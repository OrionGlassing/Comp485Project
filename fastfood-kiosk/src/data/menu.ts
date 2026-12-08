import type { Category, MenuItem, OptionGroup, Tag } from '../types'

// Shared option groups
const subSize: OptionGroup = {
  id: 'size', label: 'Size', selection: 'single',
  choices: [
    { id: '6in', label: '6 inch', priceDelta: 0, isDefault: true },
    { id: '12in', label: 'Footlong', priceDelta: 400 },
  ],
}

const bread: OptionGroup = {
  id: 'bread', label: 'Bread', selection: 'single',
  choices: [
    { id: 'italian', label: 'Italian', priceDelta: 0, isDefault: true },
    { id: 'wheat', label: 'Wheat', priceDelta: 0 },
    { id: 'herb-cheese', label: 'Herb & Cheese', priceDelta: 50 },
    { id: 'sourdough', label: 'Sourdough', priceDelta: 50 },
  ],
}

const cheese: OptionGroup = {
  id: 'cheese', label: 'Cheese', selection: 'single',
  choices: [
    { id: 'provolone', label: 'Provolone', priceDelta: 0, isDefault: true },
    { id: 'american', label: 'American', priceDelta: 0 },
    { id: 'pepper-jack', label: 'Pepper Jack', priceDelta: 0 },
    { id: 'none', label: 'No cheese', priceDelta: 0 },
  ],
}

const extras: OptionGroup = {
  id: 'extras', label: 'Add-ons', selection: 'multiple',
  choices: [
    { id: 'bacon', label: 'Bacon', priceDelta: 150 },
    { id: 'avocado', label: 'Avocado', priceDelta: 125 },
    { id: 'extra-meat', label: 'Extra meat', priceDelta: 200 },
    { id: 'extra-cheese', label: 'Extra cheese', priceDelta: 75 },
  ],
}

const comboSide: OptionGroup = {
  id: 'side', label: 'Side', selection: 'single',
  choices: [
    { id: 'chips', label: 'Kettle Chips', priceDelta: 0, isDefault: true },
    { id: 'cookie', label: 'Cookie', priceDelta: 0 },
    { id: 'mac', label: 'Mac & Cheese', priceDelta: 150 },
  ],
}

const comboDrink: OptionGroup = {
  id: 'drink', label: 'Drink', selection: 'single',
  choices: [
    { id: 'cola', label: 'Cola', priceDelta: 0, isDefault: true },
    { id: 'diet-cola', label: 'Diet Cola', priceDelta: 0 },
    { id: 'lemonade', label: 'Lemonade', priceDelta: 50 },
    { id: 'iced-tea', label: 'Iced Tea', priceDelta: 0 },
  ],
}

const drinkSize: OptionGroup = {
  id: 'size', label: 'Size', selection: 'single',
  choices: [
    { id: 'small', label: 'Small', priceDelta: 0, isDefault: true },
    { id: 'medium', label: 'Medium', priceDelta: 50 },
    { id: 'large', label: 'Large', priceDelta: 100 },
  ],
}

const subGroups = [subSize, bread, cheese, extras]
const comboGroups = [subSize, bread, comboSide, comboDrink]

export const menu: MenuItem[] = [
  // Hot Subs
  { id: 'meatball-marinara', name: 'Meatball Marinara', description: 'Slow-simmered meatballs in marinara with melted provolone.', categoryId: 'hot-subs', basePrice: 899, calories: 480, tags: ['popular'], optionGroups: subGroups },
  { id: 'philly-cheesesteak', name: 'Philly Cheesesteak', description: 'Shaved steak, grilled onions and peppers, covered in cheese.', categoryId: 'hot-subs', basePrice: 1049, calories: 520, tags: ['popular'], optionGroups: subGroups },
  { id: 'chicken-parm', name: 'Chicken Parm', description: 'Crispy chicken cutlet, marinara and parmesan, toasted.', categoryId: 'hot-subs', basePrice: 999, calories: 560, tags: [], optionGroups: subGroups },
  { id: 'grilled-chicken', name: 'Grilled Chicken', description: 'Grilled chicken with melted cheese and crispy bacon.', categoryId: 'hot-subs', basePrice: 949, calories: 470, tags: ['new', 'spicy'], optionGroups: subGroups },
  { id: 'philly-combo', name: 'Philly Combo', description: 'Philly Cheesesteak with a side and a drink.', categoryId: 'hot-subs', basePrice: 1399, calories: 900, tags: ['deal'], optionGroups: comboGroups },

  // Cold Subs
  { id: 'italian-classic', name: 'Italian Classic', description: 'Salami, ham, pepperoni and provolone with oil and vinegar.', categoryId: 'cold-subs', basePrice: 899, calories: 450, tags: ['popular'], optionGroups: subGroups },
  { id: 'turkey-club', name: 'Turkey Club', description: 'Roast turkey, bacon, lettuce, tomato and mayo.', categoryId: 'cold-subs', basePrice: 949, calories: 430, tags: [], optionGroups: subGroups },
  { id: 'tuna-salad', name: 'Tuna Salad', description: 'Classic tuna salad with crisp lettuce and tomato.', categoryId: 'cold-subs', basePrice: 849, calories: 410, tags: [], optionGroups: subGroups },
  { id: 'italian-combo', name: 'Italian Combo', description: 'Italian Classic with a side and a drink.', categoryId: 'cold-subs', basePrice: 1299, calories: 830, tags: ['deal'], optionGroups: comboGroups },

  // Vegetarian
  { id: 'fried-tofu', name: 'Fried Tofu', description: 'Crunchy & spicy tofu, topped with coleslaw and pickles.', categoryId: 'vegetarian', basePrice: 999, calories: 550, tags: ['vegetarian', 'new'], optionGroups: [cheese, extras] },
  { id: 'veggie-delight', name: 'Veggie Delight', description: 'Cucumber, peppers, spinach, tomato, onion and hummus.', categoryId: 'vegetarian', basePrice: 749, calories: 320, tags: ['vegetarian'], optionGroups: subGroups },
  { id: 'caprese', name: 'Caprese', description: 'Fresh mozzarella, ripe tomato, basil pesto and balsamic glaze.', categoryId: 'vegetarian', basePrice: 849, calories: 410, tags: ['vegetarian'], optionGroups: subGroups },
  { id: 'portobello-melt', name: 'Portobello Melt', description: 'Grilled portobello, roasted red peppers, melted provolone, micro greens.', categoryId: 'vegetarian', basePrice: 899, calories: 430, tags: ['new', 'vegetarian'], optionGroups: subGroups },
  { id: 'veggie-combo', name: 'Veggie Combo', description: 'Veggie Delight with a side and a drink.', categoryId: 'vegetarian', basePrice: 1099, calories: 700, tags: ['deal', 'vegetarian'], optionGroups: comboGroups },

  // Sides
  { id: 'kettle-chips', name: 'Kettle Chips', description: 'Thick-cut, extra crunchy, lightly salted.', categoryId: 'sides', basePrice: 199, calories: 220, tags: ['vegetarian'], optionGroups: [] },
  { id: 'french-fries', name: 'French Fries', description: 'Shoestring fries cooked in beef tallow.', categoryId: 'sides', basePrice: 299, calories: 375, tags: ['popular'], optionGroups: [] },
  { id: 'mac-and-cheese', name: 'Mac & Cheese', description: 'Thick and creamy three-cheese macaroni.', categoryId: 'sides', basePrice: 399, calories: 380, tags: ['popular', 'vegetarian'], optionGroups: [] },
  { id: 'side-salad', name: 'Side Salad', description: 'Mixed greens, tomato, cucumber and balsamic.', categoryId: 'sides', basePrice: 499, calories: 150, tags: ['vegetarian'], optionGroups: [] },
  { id: 'dill-pickle', name: 'Giant Dill Pickle', description: 'One whole crunchy, garlicky dill pickle.', categoryId: 'sides', basePrice: 149, calories: 20, tags: ['new', 'vegetarian'], optionGroups: [] },

  // Drinks
  { id: 'fountain-soda', name: 'Fountain Soda', description: 'Your choice of soda from our soda fountain.', categoryId: 'drinks', basePrice: 229, calories: 200, tags: [], optionGroups: [drinkSize] },
  { id: 'fresh-lemonade', name: 'Fresh Lemonade', description: 'Bright lemons, crisp mint, and cane sugar.', categoryId: 'drinks', basePrice: 299, calories: 180, tags: [], optionGroups: [drinkSize] },
  { id: 'iced-tea', name: 'Iced Tea', description: 'Fresh-brewed black tea, unsweetened.', categoryId: 'drinks', basePrice: 249, calories: 0, tags: [], optionGroups: [drinkSize] },
  { id: 'bottled-water', name: 'Bottled Water', description: 'Water in a bottle.', categoryId: 'drinks', basePrice: 179, calories: 0, tags: [], optionGroups: [] },

  // Desserts
  { id: 'vanilla-shake', name: 'Vanilla Milkshake', description: 'Thick and creamy, topped with whipped cream.', categoryId: 'desserts', basePrice: 449, calories: 520, tags: ['vegetarian'], optionGroups: [] },
  { id: 'chocolate-chip-cookie', name: 'Cookie', description: 'Chocolate chip cookie, crunchy exterior, gooey interior.', categoryId: 'desserts', basePrice: 149, calories: 210, tags: ['popular', 'vegetarian'], optionGroups: [] },
]

export const getItem = (id: string) => menu.find((item) => item.id === id)!

// 'all' shows everything, other filters match a tag, categories match categoryId
export const itemsFor = (category: Category) => {
  if (category.id === 'all') return menu
  if (category.kind === 'filter') return menu.filter((item) => item.tags.includes(category.id as Tag))
  return menu.filter((item) => item.categoryId === category.id)
}

// Sandwiches always open the pop-up from the + button; other items add straight to the cart
const sandwichCategories = ['hot-subs', 'cold-subs', 'vegetarian']
export const isSandwich = (item: MenuItem) => sandwichCategories.includes(item.categoryId)
