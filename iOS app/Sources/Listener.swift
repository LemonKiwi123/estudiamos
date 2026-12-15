import AVFoundation
import Speech

/* Say it!: listens with Apple's speech recognizer and sends the page the same messages the Android app does
   (see skListen in speakgame.js). Codes: 2 = no connection, 3 = microphone trouble, 7 = nothing heard, 9 = not allowed,
   12 = language not available. Everything here runs on the main thread. */
final class Listener {
    private let send: (_ function: String, _ value: Any) -> Void
    private var engine: AVAudioEngine?
    private var request: SFSpeechAudioBufferRecognitionRequest?
    private var task: SFSpeechRecognitionTask?
    private var silence: Timer?
    private var best: [String] = []
    private var lastLevel = Date.distantPast
    private var round = 0          // messages from an earlier round are ignored

    init(send: @escaping (String, Any) -> Void) { self.send = send }

    func start(_ lang: String) {
        close()
        round += 1
        let mine = round
        SFSpeechRecognizer.requestAuthorization { status in
            AVAudioSession.sharedInstance().requestRecordPermission { micOK in
                DispatchQueue.main.async {
                    guard mine == self.round else { return }
                    if status == .authorized && micOK { self.listen(lang, mine) } else { self.send("__androidSpeechError", 9) }
                }
            }
        }
    }

    /// The player tapped the microphone again: finish with what was heard so far
    func stop() {
        if task != nil { finish() } else { round += 1 }
    }

    private func listen(_ lang: String, _ mine: Int) {
        guard let recognizer = lang.isEmpty ? SFSpeechRecognizer() : SFSpeechRecognizer(locale: Locale(identifier: lang)) else {
            return send("__androidSpeechError", 12)
        }
        guard recognizer.isAvailable else { return send("__androidSpeechError", 2) }
        do {
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.playAndRecord, mode: .measurement, options: [.defaultToSpeaker, .duckOthers])
            try session.setActive(true, options: .notifyOthersOnDeactivation)
            let engine = AVAudioEngine(), request = SFSpeechAudioBufferRecognitionRequest()
            self.engine = engine
            self.request = request
            request.shouldReportPartialResults = true
            let input = engine.inputNode, format = input.outputFormat(forBus: 0)
            guard format.sampleRate > 0, format.channelCount > 0 else { close(); return send("__androidSpeechError", 3) }
            input.installTap(onBus: 0, bufferSize: 1024, format: format) { [weak self] buffer, _ in
                request.append(buffer)
                let level = Listener.level(buffer)
                DispatchQueue.main.async { self?.showLevel(level, mine) }
            }
            engine.prepare()
            try engine.start()
            best = []
            task = recognizer.recognitionTask(with: request) { [weak self] result, error in
                DispatchQueue.main.async { self?.heard(result, error, mine) }
            }
            wait(8)     // nothing said at all
        } catch {
            close()
            send("__androidSpeechError", 3)
        }
    }

    private func heard(_ result: SFSpeechRecognitionResult?, _ error: Error?, _ mine: Int) {
        guard mine == round, task != nil else { return }
        if let result = result {
            let list = result.transcriptions.prefix(5).map { $0.formattedString }.filter { !$0.isEmpty }
            if !list.isEmpty { best = list; send("__androidSpeechPartial", list) }
            if result.isFinal { finish() } else if !list.isEmpty { wait(2.5) }     // the speaker paused
        } else if error != nil { finish() }
    }

    private func wait(_ seconds: TimeInterval) {
        silence?.invalidate()
        silence = Timer.scheduledTimer(withTimeInterval: seconds, repeats: false) { [weak self] _ in self?.finish() }
    }

    private func finish() {
        let list = best
        round += 1
        close()
        if list.isEmpty { send("__androidSpeechError", 7) } else { send("__androidSpeechResult", list) }
    }

    private func close() {
        silence?.invalidate()
        silence = nil
        let wasOn = engine != nil
        engine?.inputNode.removeTap(onBus: 0)
        engine?.stop()
        engine = nil
        request?.endAudio()
        request = nil
        task?.cancel()
        task = nil
        best = []
        if wasOn { try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .default, options: [.mixWithOthers]) }
    }

    /// Loudness for the meter, on the page's scale: about -2 (quiet) to 9 (loud)
    private static func level(_ buffer: AVAudioPCMBuffer) -> Float {
        guard let samples = buffer.floatChannelData?[0], buffer.frameLength > 0 else { return -2 }
        var sum: Float = 0
        for i in 0..<Int(buffer.frameLength) { sum += samples[i] * samples[i] }
        let db: Float = 20 * log10(max(sqrt(sum / Float(buffer.frameLength)), 0.00001))
        return min(9, max(-2, (db + 50) / 35 * 11 - 2))
    }

    private func showLevel(_ level: Float, _ mine: Int) {
        guard mine == round, Date().timeIntervalSince(lastLevel) > 0.08 else { return }
        lastLevel = Date()
        send("__androidSpeechLevel", Double(level))
    }
}
