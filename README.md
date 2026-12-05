<img src="assets/spaceeditor.png" width="90" align="right">

# SpaceEditor

<details open>
<summary><b>In English</b></summary>

<br>

A small desktop app for voicing command packs for voice assistants. You open a pack's JSON, pick a command, listen to the phrases and assign the one you want. The app writes the `Sound.PlayWav:` paths for you, so no more typing them by hand into hundreds of commands.

What it can do:
- shows the pack as a folder tree, with search and a "not voiced yet" filter
- preview a phrase before assigning it, 120+ ready-made Russian phrases
- pick several phrases and let it choose a random one on save
- bulk voicing for the whole pack, one folder or search results
- compare two versions of a pack and see what was added, removed or changed
- restores unsaved work after a crash, Russian and English UI, auto-updates

Download `SpaceEditor.exe` from [releases](https://github.com/m0onmag/SpaceEditor/releases/latest), it's portable, no install needed. Windows only for now.

To run from source: `npm install`, then `npm start` (Node 22).

The rest of this README is in Russian, but the screenshots below should give you the idea.

</details>

Прога для озвучки паков голосовых команд. Открываешь JSON пака, выбираешь команду, ставишь ей фразу из списка и сохраняешь.

Сделал её, потому что надоело вручную прописывать `Sound.PlayWav:Voices/...` в каждой команде. Когда в паке пара сотен команд, это убивает, а одна опечатка в названии файла и звук уже не играет. Тут всё выбирается мышкой, а пути программа пишет сама.

![SpaceEditor](docs/editor.png)

## Скачать

Бери `SpaceEditor.exe` в [релизах](https://github.com/m0onmag/SpaceEditor/releases/latest). Устанавливать не надо, просто запускаешь. Пока только Windows.

## Что внутри

- пак открывается деревом, как папки, есть поиск
- можно отфильтровать команды без озвучки, чтобы сразу видеть, что ещё не сделано
- фразу можно послушать перед тем, как назначить
- около 120 готовых фраз на русском, почти все в двух вариантах: с «сэр» и без
- можно отметить несколько фраз, тогда при сохранении в команду попадёт случайная из них
- массовая озвучка: на весь пак, на одну папку или на то, что нашлось поиском
- сравнение двух паков, видно, что добавили, удалили и поменяли
- заметки к командам
- если прога вылетела, несохранённый пак восстанавливается
- Ctrl+Z / Ctrl+Y, Ctrl+S, Ctrl+O, Ctrl+F, стрелками листать команды
- тёмная и светлая тема, русский и английский
- прога сама говорит голосом, что сделала (выключается в настройках)
- фон с эквалайзером, на слабом ПК можно включить облегчённый режим
- обновляется сама

Так выглядит выбор фразы и сравнение двух версий пака:

<p>
  <img src="docs/voice-picker.png" width="49%">
  <img src="docs/compare.png" width="49%">
</p>

Настройки и черновики лежат в `%APPDATA%\SpaceEditor`, если что.

## Какой нужен пак

Обычный JSON, где есть папки (`children`) и команды (`"type": "command"`). Программа меняет только шаги `Sound.PlayWav:`, всё остальное в паке остаётся как было.

```json
{
  "children": [
    {
      "name": "Медиа",
      "children": [
        {
          "type": "command",
          "name": "Открой YouTube",
          "sequence": ["Sound.PlayWav:Voices/Музыка_Медиа/Открываю YouTube, сэр.wav"]
        }
      ]
    }
  ]
}
```

## Запустить из исходников

Нужен Node 22.

```bash
git clone https://github.com/m0onmag/SpaceEditor.git
cd SpaceEditor
npm install
npm start
```

Собрать exe: `npm run build`, он появится в `dist`. Релизы собираются сами через Actions, когда пушу тег.

## Дальше

Хочу добавить свои папки с голосами, чтобы можно было подкинуть свои wav, и попробовать собрать под Linux. Если нашли баг или есть идея, пишите в [issues](https://github.com/m0onmag/SpaceEditor/issues).

Лицензия MIT.
