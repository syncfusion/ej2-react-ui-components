# React Emoji Picker

> **Using this package with an AI coding agent**
>
> Before generating Syncfusion code, ask your AI coding agent to run the Syncfusion setup using the following prompt:
>
> ```text
> Set up this project for Syncfusion before generating code. Fetch
> and follow the official instructions at https://ai.syncfusion.com,
> then report the detected platform, installed skill pack, MCP
> status, and any required licensing action.
> ```
> The setup detects your project's platform and loads the appropriate Syncfusion skill pack. No Syncfusion account or MCP key is required to install or read Syncfusion agent skills.
>
> **Platform reference:** [https://ai.syncfusion.com/react/llms.txt](https://ai.syncfusion.com/react/llms.txt)

The [React Emoji Picker](https://www.syncfusion.com/react-ui-components) opens a searchable, categorized emoji palette from a button. It is designed for chat, social, and messaging experiences. The host application decides where the selected emoji is inserted.

<div align="center">
    <h4>
        <a href="#quick-start">Getting started</a> &#x2022;
        <a href="https://ej2.syncfusion.com/demos/#/tailwind3/emoji-picker/overview.html">Online demos</a> &#x2022;
        <a href="https://www.syncfusion.com/react-ui-components">Learn more</a>
    </h4>
</div>

![JavaScript Emoji Picker](https://raw.githubusercontent.com/SyncfusionExamples/nuget-img/master/javascript/javascript-emoji-picker.webp)

<p align="center">
Trusted by the world's leading companies
  <a href="https://www.syncfusion.com">
    <img src="https://ej2.syncfusion.com/home/images/trusted_companies.png" alt="Trusted by the world's leading companies">
  </a>
</p>

## Quick Start

This guide uses Vite as the bundler and development environment for the React Emoji Picker. Install [Node.js](https://nodejs.org/) before proceeding. For detailed information about Vite's capabilities and configuration options, refer to the [Vite documentation](https://vitejs.dev/).

### Create a React application

Run the following command to create a React application with TypeScript:

```sh
npm create vite@latest my-app -- --template react-ts
```

When the command prompts you to install packages, select `No`. The Syncfusion packages are not installed yet.

Then navigate to the project folder and install the dependencies:

```sh
cd my-app
npm install
```

### Install the Emoji Picker package

```sh
npm install @syncfusion/ej2-react-emoji-picker --save
```

### Add the CSS reference

Install the Syncfusion Tailwind 3 theme package:

```sh
npm install @syncfusion/ej2-tailwind3-theme --save
```

Then add the following CSS reference to the `src/App.css` file:

```css
@import '../node_modules/@syncfusion/ej2-tailwind3-theme/styles/emoji-picker/index.css';
```

### Add the Emoji Picker component

Add the Emoji Picker to the `src/App.tsx` file and add the component to the returned JSX:

```tsx
import './App.css';
import { EmojiPickerComponent } from '@syncfusion/ej2-react-emoji-picker';

function App() {
  return (
    <div className="App">
      <EmojiPickerComponent />
    </div>
  );
}

export default App;
```

<blockquote>
    <p><b>Note:</b></p>
    <span>The Emoji Picker loads its default palette without extra configuration. To use your own emoji data, set the <code>items</code> property. Each item needs <code>value</code>, <code>name</code>, <code>keywords</code>, and <code>groupBy</code>. Use the Emoji Picker samples on the [online demos](https://ej2.syncfusion.com/demos/#/tailwind3/emoji-picker/overview.html) as a reference.</span>
</blockquote>

### Run the application

```sh
npm run dev
```

Open the application in a browser, then open the emoji palette to choose an emoji.

## Supported frameworks

The Emoji Picker control is also offered in the following list of frameworks.

| [<img src="https://ej2.syncfusion.com/github/images/angular-new.svg" height="50" />](https://www.syncfusion.com/angular-ui-components?utm_medium=listing&utm_source=github)<br/>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[Angular](https://www.syncfusion.com/angular-ui-components?utm_medium=listing&utm_source=github)&nbsp;&nbsp;&nbsp;&nbsp; | [<img src="https://ej2.syncfusion.com/github/images/react.svg"  height="50" />](https://www.syncfusion.com/react-ui-components?utm_medium=listing&utm_source=github)<br/>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[React](https://www.syncfusion.com/react-ui-components?utm_medium=listing&utm_source=github)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | [<img src="https://ej2.syncfusion.com/github/images/vue.svg" height="50" />](https://www.syncfusion.com/vue-ui-components?utm_medium=listing&utm_source=github)<br/>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[Vue](https://www.syncfusion.com/vue-ui-components?utm_medium=listing&utm_source=github)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | [<img src="https://ej2.syncfusion.com/github/images/netcore.svg" height="50" />](https://www.syncfusion.com/aspnet-core-ui-controls?utm_medium=listing&utm_source=github)<br/>&nbsp;&nbsp;[ASP.NET&nbsp;Core](https://www.syncfusion.com/aspnet-core-ui-controls?utm_medium=listing&utm_source=github)&nbsp;&nbsp; | [<img src="https://ej2.syncfusion.com/github/images/netmvc.svg" height="50" />](https://www.syncfusion.com/aspnet-mvc-ui-controls?utm_medium=listing&utm_source=github)<br/>&nbsp;&nbsp;[ASP.NET&nbsp;MVC](https://www.syncfusion.com/aspnet-mvc-ui-controls?utm_medium=listing&utm_source=github)&nbsp;&nbsp; | 
| :-----: | :-----: | :-----: | :-----: | :-----: |

## Showcase samples

* [React Emoji Picker Overview](https://ej2.syncfusion.com/react/demos/#/tailwind3/emoji-picker/overview.html)
* [React Emoji Picker APIs](https://ej2.syncfusion.com/react/demos/#/tailwind3/emoji-picker/api.html)
* [React Emoji Picker Chat UI demo](https://ej2.syncfusion.com/react/demos/#/tailwind3/emoji-picker/chat-ui.html)

## Key features

* **Categorized Emoji Palette** - Provides built-in categories for Smileys & People, Animals & Nature, Food & Drink, Activities, Travel & Places, Objects, and Symbols.

* **Custom Items and Categories** - Supply items with `value`, `name`, `keywords`, and `groupBy` properties. Items are grouped by category, or shown in a flat grid when no group is set.

* **Emoji Search** - Filters items by name, keywords, and code point. Search is enabled by default and can be turned off with `enableSearch`.

* **Recent Items** - Tracks recently selected items per instance and shows them in a recent category. Use `showRecent` to show the category and `enablePersistence` to keep recent items across page loads.

* **Item Templates** - Customize how each item renders with the `itemTemplate` property.

* **Button and Popup** - Show or hide the trigger button with `showButton`, set its icon with `iconCss`, and size the popup with `popupWidth` and `popupHeight`.

* **Keyboard Accessibility** - Supports arrow keys, Home, End, Enter, Space, Escape, and Tab. The popup uses the dialog role, and search results are announced through a polite live region.

* **Localization and Theming** - Supports localization, right-to-left layouts with `enableRtl`, and Syncfusion themes.

* **Modular Architecture** - Uses EJ2 Button, Popup, TextBox, and Toolbar modules and supports tree-shaking.

## Resources

* [Theme Studio](https://ej2.syncfusion.com/themestudio/)
* [Custom Resource Generator](https://crg.syncfusion.com/)
* [Road Map](https://www.syncfusion.com/products/roadmap/essential-js2?utm_medium=listing&utm_source=github)

## Support

Product support is available through the following channels.

* [Support ticket](https://support.syncfusion.com/support/tickets/create) - Guaranteed response in 24 hours | Unlimited tickets | Holiday support
* [Community forum](https://www.syncfusion.com/forums/essential-js2)
* [GitHub issues](https://github.com/syncfusion/ej2-javascript-ui-controls/issues/new)
* [Request feature or report bug](https://www.syncfusion.com/feedback/javascript)

## Change log

Check the changelog in the [Syncfusion Essential JS 2 repository](https://github.com/syncfusion/ej2-react-ui-components/blob/master/components/emoji-picker/CHANGELOG.md). Get minor improvements and bug fixes every week to stay up to date with frequent updates.

## License and copyright

> This is a commercial product and requires a paid license for possession or use. Syncfusion licensed software, including this component, is subject to the terms and conditions of the Syncfusion [EULA](https://www.syncfusion.com/eula/es/). To acquire a license for 140+ [React UI components](https://www.syncfusion.com/react-components), you can [purchase](https://www.syncfusion.com/sales/products) or [start a free 30-day trial](https://www.syncfusion.com/account/manage-trials/start-trials).

> A free community license is also available for companies and individuals whose organizations have less than $1 million USD in annual gross revenue and five or fewer developers.

See [LICENSE FILE](https://github.com/syncfusion/ej2/blob/master/license?utm_source=npm&utm_medium=listing&utm_campaign=react-emoji-picker-npm) for more info.

© Copyright 2026 Syncfusion<sup>®</sup> Inc. All Rights Reserved. The Syncfusion<sup>®</sup> Essential Studio<sup>®</sup> license and copyright applies to this distribution.
