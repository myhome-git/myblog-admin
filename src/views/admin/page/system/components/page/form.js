export default function() {
  return {
    split: 6,
    items: [
      {
        label: () => '内容',
        prop: 'searchText',
        type: 'input',
        options: {
          pressEnter: true
        }
      }
    ]
  }
}