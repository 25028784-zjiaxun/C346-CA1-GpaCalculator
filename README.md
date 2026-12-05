# GPA Calculator

<!-- . -->

A React Native app built with Expo for C346 CA1. Students can track module grades and credits, calculate their overall GPA, and preview how a grade change would affect it.

[Open the demo video folder on SharePoint](https://myrp-my.sharepoint.com/:f:/g/personal/25028784_myrp_edu_sg/IgCT5YUaFiljQoEPCrgFjViFAWsN-FDz5rvxl0bUd881xcs?tdid=25c93597-84f0-4902-bbd8-d4b49ff4add2)

## Run on Android

With Node.js and npm installed, start an Android emulator from Android Studio. From the project folder, run:

```sh
npm ci
npm run android
```

## Use the calculator

1. Tap **Add Module**, enter a unique module code and a positive number of credits, select a grade, and tap **Save Module**.
2. Tap **Calculate GPA** on the home screen to see the credit-weighted GPA and total credits. For example, an A in a four-credit module and a B in a two-credit module give `(4 × 4 + 3 × 2) ÷ 6 = 3.67`.
3. Tap a module in the list to edit it. Select a different grade and tap **Preview grade change** to compare the current and predicted GPA using the module’s saved credits. Tap **Save Module** to keep your changes.
4. To remove a module, open it, tap **Delete Module**, and confirm.

The app uses AsyncStorage to remember additions, edits, and deletions on the device. It restores the saved list when you reload or reopen the app, including an empty list if you deleted every module.
