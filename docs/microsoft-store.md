# Publishing Estudiamos on the Microsoft Store

## 1. Your part in Partner Center (one time)

1. Sign up at <https://developer.microsoft.com/en-us/windows/publish> as an **Individual** developer (free; Microsoft checks an ID and a selfie).
2. **Apps and games › New product › MSIX or PWA app**, and reserve the name **Estudiamos** (if it's taken, try "Estudiamos Flashcards").
3. Open **Product management › Product identity** and copy three values into `Release tools\store\store-identity.json`:

```json
{ "name": "Package/Identity/Name", "publisher": "Package/Identity/Publisher (starts with CN=)", "publisherName": "Package/Properties/PublisherDisplayName" }
```

## 2. Build the package

```
node "Release tools\make-msix.js"
```

This makes `Releases\Estudiamos-<version>.msix`. Microsoft signs it when you submit it.

## 3. The submission

**Pricing and availability:** Free, all markets.

**Properties**
- Category: **Education** (subcategory: Language)
- Privacy policy URL: <https://github.com/LemonKiwi123/estudiamos/blob/main/docs/privacy.md>
- Website: <https://github.com/LemonKiwi123/estudiamos>
- Support contact: <https://github.com/LemonKiwi123/estudiamos/issues>
- Product declarations: it doesn't collect personal data; it can be installed on removable storage: no

**Age ratings:** answer the questionnaire. Estudiamos has no violence beyond cartoon battles in the word games, no user chat, no purchases and no ads. It usually comes out as **Everyone / 7+**. The "share location", "personal info" and "unrestricted internet" questions are all **No**. "Users can interact" is **No** (feedback opens GitHub in the browser).

**Packages:** upload the `.msix`.

**Why the app needs `runFullTrust`** (Partner Center asks; paste this):
> Estudiamos is a desktop app that runs a small local server (bundled Node.js) so the user's phone can sync their own flashcards with their PC over the home network. The launcher starts that server and opens the app window. It needs full trust to run the bundled server and to open the private-network firewall port the user's phone connects to. No data is sent to the developer.

**Store listing:** the text and screenshots for each language are in [store-listing/en.md](store-listing/en.md) (English) and [store-listing/es.md](store-listing/es.md) (Spanish, for Spain and Mexico).

## 4. Updates later

Raise the version as usual with make-release, then run `make-msix.js` and submit the new `.msix` as an update in Partner Center. The Store version doesn't update itself: the Store does it.
