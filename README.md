# Sanitize Richtext DatoCMS plugin

Remove styles copied from MS Word and others

## Configuration

No configuration is needed: by default every HTML editor field keeps the same set of tags.

Optionally, the plugin settings screen can limit each field to the tags its HTML editor toolbar can produce. With **Only keep the tags each field's HTML editor toolbar can produce** turned on, a field whose toolbar only has "Bold" drops pasted headings, lists and tables but keeps their text. Fields whose toolbar includes "Show source" are not restricted, because editors can type any markup there.

**Tags always kept** (default `br, iframe`) lists tags kept in every restricted field, for markup the toolbar cannot insert. Paragraphs are always kept, and this list can only pick from the tags the plugin already allows.

## Development

Install all the project dependencies with:

```
yarn install
```

Add this plugin in development mode to one of your DatoCMS project with:

```
yarn addToProject
```

Start the local development server with:

```
yarn start
```

The plugin will be served from [https://datocms-plugin-datocms-plugin-sanitize-richtext.localtunnel.me/](https://datocms-plugin-datocms-plugin-sanitize-richtext.localtunnel.me/). Insert this URL as the plugin [Entry point URL](https://www.datocms.com/docs/plugins/creating-a-new-plugin/).

## Publishing

Before publishing this plugin, make sure:

* you've properly described any configuration parameters in this README file;
* you've properly compiled this project's `package.json` following the [official rules](https://www.datocms.com/docs/plugins/publishing/);
* you've added a cover image (`cover.png`) and a preview GIF (`preview.gif`) into the `docs` folder.

When everything's ready, just run:

```
yarn publish
```
