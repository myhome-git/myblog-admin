export default function() {
  return {
    split: 6,
    items: [
      {
        label: () => '搜索内容',
        prop: 'name',
        type: 'input',
        options: {
          pressEnter: true
        }
      }
    ]
  }
}