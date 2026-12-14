startVideo = (path, theMarkOfTheBeginningOfAll, theMarkOfTheEndOfAll) => {
    source.setAttribute('src', path);
    source.setAttribute('type', 'video/mp4');
    vid.appendChild(source);
    vid.play();
    console.log({
        src: source.getAttribute('src'),
        type: source.getAttribute('type'),
    });
    vid.addEventListener("timeupdate", getCurTime);
    if (theMarkOfTheBeginningOfAll.trim() !== "0" && theMarkOfTheEndOfAll.trim() === "0") { setPause(); } //если параметр theMarkOfTheBeginningOfAll (в функции локально обозначает начало выбранного фрагмента) не равен "0", а параметр theMarkOfTheEndOfAll(в функции локально обозначает конец фрагмента) одновременно равен "0" описываемый код при запуске видео  ставит его на паузу, иначе текущий фрагмент видео запускается как обычно. (Логика работы основана на изначально введенном правиле при обозначении общего отрезка всего видео - т.е. All, метки начала и конча воспроизведения обозначаются: "0" и обрабатываются далее кодом преобразуя их в значение фактического начала всего видео и в значение фактического конца всего видео. При просмотре видео и переходе от других отрезков указанных в меню к меню All программой предлогается начать воспроизведение видео с точки текущего восроизведения видео, либо оставить стандартное воспроизведение - с начала всей видеозаписи)
}