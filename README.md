# OnPager

[Руководство на русском](https://docs.onpager.ru/ru/welcome.html) · [English guide](https://docs.onpager.ru/en/welcome.html)

В [site](site/) находится готовый сайт с локальным поиском, иллюстрациями и книгами. Для чтения без подключения к сети скачайте PDF.

| Руководство | Русский | English |
| --- | --- | --- |
| Дежурному | [PDF](site/ru/responder.pdf) | [On call](site/en/responder.pdf) |
| Команде | [PDF](site/ru/team.pdf) | [Team setup](site/en/team.pdf) |
| Эксплуатация | [PDF](site/ru/operations.pdf) | [Operations](site/en/operations.pdf) |

Статьи, переводы и иллюстрации обновляются вместе с продуктом. Следующая публикация заменит содержимое каталога `site/` целиком. Чтобы сообщить о неточности, укажите адрес статьи, язык и редакцию из нижней части страницы. Не прикладывайте коды, токены или персональные данные.

[GitHub Actions](.github/workflows/pages.yml) публикует только `site/` из ветки `main`. Для локального просмотра запустите `python3 -m http.server 4188 --bind 127.0.0.1 --directory site` из корня репозитория и откройте [локальную копию](http://127.0.0.1:4188/).
