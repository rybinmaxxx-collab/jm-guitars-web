export const site = {
  name: 'JM Guitars',
  brand: 'JM GUITARS.',
  description: 'Электрогитары под заказ. Классические формы в индивидуальном исполнении.',
}

export const homeLinks = [
  { href: '#portfolio', label: 'Работы' },
  { href: '#workshop', label: 'Мастерская' },
  { href: '#customization', label: 'Свой инструмент' },
]

export const additionalLinks = [
  { href: '/configurator', label: 'Конфигуратор' },
  { href: '#faq', label: 'Вопросы' },
  { href: '#order', label: 'Черновик заявки' },
]

export const customization = [
  { id: 'shape', title: 'Форма', description: 'Контур корпуса и профиль грифа.' },
  { id: 'finish', title: 'Материалы и отделка', description: 'Дерево, цвет и фактура поверхности.' },
  { id: 'electronics', title: 'Электроника', description: 'Звукосниматели и управление звуком.' },
  { id: 'hardware', title: 'Фурнитура', description: 'Бридж, колки и другие детали инструмента.' },
] as const

export const faq = [
  { question: 'Что указать в пожеланиях?', answer: 'Опишите желаемый звук, форму и внешний вид. Можно добавить ссылку на пример инструмента.' },
  { question: 'Нужна ли готовая спецификация?', answer: 'Чтобы подготовить черновик, достаточно описать идею. Бюджет и желаемый срок можно уточнить позже.' },
  { question: 'Как сохранить черновик?', answer: 'На последнем шаге скачайте текстовый файл или скопируйте ответы.' },
]
