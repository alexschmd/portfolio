---
app: Lodge
updated: "2026-12-28"
---

Applies to the Lodge app on iPhone and Apple TV.

**In short:** Lodge connects your device directly to your own Jellyfin server. The developer doesn’t run any server for the app and doesn’t receive any data from you. There are no ads, no tracking, and no usage analytics.

## Who is responsible

Alexander Schmid  
[mail@schmidalex.de](mailto:mail@schmidalex.de)

Your Jellyfin server is the responsibility of whoever runs it, which may be you or, for example, a family member. Ask them what is stored there.

## What is stored on your device

- **Sign-in:** the server address, your user name, and an access token, kept in the device’s protected keychain. Lodge doesn’t store your password.
- **Library:** a copy of your list of titles with artwork and playback positions, so the app starts quickly.
- **Settings** and playback positions that haven’t reached the server yet.
- **iPhone only:** movies and episodes you download. Titles and artwork from your library also appear in iPhone search.

If you back up your iPhone to iCloud or a computer, the backup may include settings and the copy of your list of titles. Downloaded movies are excluded.

## What is sent to your Jellyfin server

- when you sign in, your user name and password or, with Quick Connect, a one-time code instead, and only the access token after that
- the app’s name and version, “iPhone” or “Apple TV”, and a random identifier for this sign-in
- what you play, where you stop, and what you mark as watched or add to your list
- search text when you search for people
- your IP address, as with any connection

Without HTTPS, the connection isn’t encrypted. Lodge allows this only on your home network and through Tailscale, and tells you when you sign in.

## Searching your home network

When you sign in, Lodge asks the devices on your network whether one of them is a Jellyfin server. On iPhone, the system asks for your permission first.

If a server it finds reports an address of its own, Lodge checks whether the server can be reached there too. That address may be on the internet, for example if the server is also available away from home.

During the search and this check, the other side learns your IP address even before you sign in. When Lodge contacts an address directly, it also sends the app’s name and version, “iPhone” or “Apple TV”, and a random identifier. Your user name and password are not included. The developer learns nothing about this.

## What Apple processes

If you use Siri, Apple processes your request under its own [privacy policy](https://www.apple.com/legal/privacy/). The same applies to the App Store. If you share analytics with app developers in your device settings, Apple may show the developer crash reports. You can turn this off there at any time.

## Legal basis

The app processes this data only to provide the features you use (Art. 6(1)(b) GDPR).

## Deleting your data

Sign out in Settings. Lodge then deletes the sign-in, the copy of your library, artwork, downloaded movies, and the entries in iPhone search. Remaining settings are removed when you delete the app. Sign out before deleting the app, because the system may otherwise keep keychain entries. Delete data on your server there.

## Your rights

You have the right to access, correct, delete, restrict, and transfer your data, and to object to its processing. You can also complain to a data protection authority. Because the developer receives no data from the app, they can usually only answer questions about messages you sent them yourself.

Lodge is an independent project and is not affiliated with Jellyfin.
