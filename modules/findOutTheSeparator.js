findOutTheSeparator = () => {
    const secondNameOfTheMenu = '1' + keyMaster();
    const contentOfTheSecondMenu = getItemFunction(secondNameOfTheMenu);
    const nonAlphanumeric = contentOfTheSecondMenu.match(/[^\p{L}\p{N}\s]+/gu) || [];
    return nonAlphanumeric;
};