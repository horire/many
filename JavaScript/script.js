const menu = document.querySelector('#menu');
const lists = [
  {
    name: 'イチゴ',
    img: 'dummy.png',
    price: 450,
  },
  {
    name: 'ライム',
    img: 'dummy2.png',
    price: 400,
  },
  {
    name: 'マンゴー',
    img: 'dummy3.png',
    price: 500,
  },
  {
    name: 'レモン',
    img: 'dummy4.png',
    price: 400,
  },
  {
    name: 'イチジク',
    img: 'dummy5.png',
    price: 500,
  },
  {
    name: 'リンゴ',
    img: 'dummy6.png',
    price: 400,
  },
  // 'strawberry.jpg',
  // 'lime.jpg',
  // 'mango.jpg',
  // 'lemon.jpg',
  // 'fig.jpg',
  // 'apple.jpg',
];


for (let i = 0; i < lists.length; i++) {
  // 分割代入
  // const name = lists[i].name;
  // const img = lists[i].img;
  // const price = lists[i].price;


  const {name,img,price} = lists[i];
  const content = `<div><img src="images/${img}" alt=""><h2>${name}</h2><p>${price}円</p></div>`;
  menu.insertAdjacentHTML('beforeend', content);
};
