function alignMenuWithBrochure(menu) {
  const renameItem = (categoryName, oldName, newName) => {
    const category = menu.find(entry => entry.category === categoryName);
    const item = category?.items.find(entry => entry.name === oldName);
    if (item) item.name = newName;
  };

  renameItem('Braj Ke Galiyon Se', 'Matar Kulcha', 'Matra Kulcha');
  renameItem('Braj Ke Galiyon Se', 'Matar Dal with Biscuit Roti', 'Muradabadi Dal with Biscuiti Roti');
  renameItem('Dilli Ke Chowk Se', 'Nutri Kuchka', 'Nutri Kulcha');

  const dilliMenu = menu.find(entry => entry.category === 'Dilli Ke Chowk Se');
  if (dilliMenu) {
    dilliMenu.category = 'Dilli Ke Chandni Chowk Se';
    dilliMenu.items = dilliMenu.items.filter(item => item.name !== 'Spiral Potato');
    if (!dilliMenu.items.some(item => item.name === 'Raj Kachori')) {
      dilliMenu.items.splice(1, 0, {
        name: 'Raj Kachori',
        description: 'Crispy deep-fried kachori filled with potatoes, moong dal, yoghurt, spices and chutneys, topped with coriander, sev and pomegranate.'
      });
    }
  }

  return menu;
}