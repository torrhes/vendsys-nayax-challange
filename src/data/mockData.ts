import type { Operator, Market, PosAsset, Region } from '@/types';

// Mock Markets Data
export const mockMarkets: Market[] = [
  {
    id: '1',
    marketNumber: '12345678',
    mgmtNumber: 'MGT001',
    account: 'Athens First',
    location: 'Downtown',
    provider: 'VendSys Test',
    providerConfig: '',
    active: true,
    hasPriceTags: true,
    applyFeeToTopUps: false,
    creditCardFee: 0.5,
    creditCardFeePercent: 2.5,
    lastVdiMarketPush: '2024-01-10 14:30',
    lastVdiProductPush: '2024-01-10 14:30',
    lastSaleReceived: '2024-01-12 09:15',
    vdiProductsInQueue: 0,
    region: 'north'
  },
  {
    id: '2',
    marketNumber: '12345687',
    mgmtNumber: 'MGT002',
    account: 'Athens First',
    location: 'Midtown',
    provider: 'My Market Choice',
    providerConfig: '',
    active: true,
    hasPriceTags: true,
    applyFeeToTopUps: true,
    creditCardFee: 0.75,
    creditCardFeePercent: 3.0,
    lastVdiMarketPush: '2024-01-09 10:00',
    lastVdiProductPush: '2024-01-09 10:00',
    lastSaleReceived: '2024-01-11 16:45',
    vdiProductsInQueue: 2,
    region: 'south'
  },
  {
    id: '3',
    marketNumber: '56781234',
    mgmtNumber: 'MGT003',
    account: 'Athens First',
    location: 'Airport',
    provider: 'Patron',
    providerConfig: 'config_v2',
    active: true,
    hasPriceTags: false,
    applyFeeToTopUps: false,
    creditCardFee: 0.5,
    creditCardFeePercent: 2.0,
    lastVdiMarketPush: '2024-01-08 08:00',
    lastVdiProductPush: '2024-01-08 08:00',
    lastSaleReceived: '2024-01-10 11:30',
    vdiProductsInQueue: 0,
    region: 'east'
  },
  {
    id: '4',
    marketNumber: '87654321',
    mgmtNumber: 'MGT004',
    account: 'Metro Foods',
    location: 'Mall Plaza',
    provider: 'VendSys Test',
    providerConfig: '',
    active: true,
    hasPriceTags: true,
    applyFeeToTopUps: true,
    creditCardFee: 0.6,
    creditCardFeePercent: 2.75,
    lastVdiMarketPush: '2024-01-11 15:20',
    lastVdiProductPush: '2024-01-11 15:20',
    lastSaleReceived: '2024-01-12 08:00',
    vdiProductsInQueue: 1,
    region: 'west'
  },
  {
    id: '5',
    marketNumber: '11223344',
    mgmtNumber: 'MGT005',
    account: 'Quick Mart',
    location: 'University',
    provider: 'My Market Choice',
    providerConfig: '',
    active: false,
    hasPriceTags: true,
    applyFeeToTopUps: false,
    creditCardFee: 0.5,
    creditCardFeePercent: 2.5,
    lastVdiMarketPush: '2023-12-15 09:00',
    lastVdiProductPush: '2023-12-15 09:00',
    lastSaleReceived: '2023-12-20 14:00',
    vdiProductsInQueue: 0,
    region: 'north'
  },
  {
    id: '6',
    marketNumber: '55667788',
    mgmtNumber: 'MGT006',
    account: 'Athens First',
    location: 'Hospital',
    provider: 'Patron',
    providerConfig: '',
    active: true,
    hasPriceTags: true,
    applyFeeToTopUps: true,
    creditCardFee: 0.45,
    creditCardFeePercent: 2.25,
    lastVdiMarketPush: '2024-01-12 06:00',
    lastVdiProductPush: '2024-01-12 06:00',
    lastSaleReceived: '2024-01-12 10:30',
    vdiProductsInQueue: 0,
    region: 'south'
  },
  {
    id: '7',
    marketNumber: '99887766',
    mgmtNumber: 'MGT007',
    account: 'Metro Foods',
    location: 'Office Park',
    provider: 'VendSys Test',
    providerConfig: 'config_v3',
    active: true,
    hasPriceTags: false,
    applyFeeToTopUps: false,
    creditCardFee: 0.55,
    creditCardFeePercent: 2.5,
    lastVdiMarketPush: '2024-01-10 12:00',
    lastVdiProductPush: '2024-01-10 12:00',
    lastSaleReceived: '2024-01-11 18:00',
    vdiProductsInQueue: 3,
    region: 'east'
  },
  {
    id: '8',
    marketNumber: '33445566',
    mgmtNumber: 'MGT008',
    account: 'Quick Mart',
    location: 'Train Station',
    provider: 'My Market Choice',
    providerConfig: '',
    active: true,
    hasPriceTags: true,
    applyFeeToTopUps: true,
    creditCardFee: 0.65,
    creditCardFeePercent: 3.0,
    lastVdiMarketPush: '2024-01-11 08:30',
    lastVdiProductPush: '2024-01-11 08:30',
    lastSaleReceived: '2024-01-12 07:45',
    vdiProductsInQueue: 0,
    region: 'west'
  },
  {
    id: '9',
    marketNumber: '77889900',
    mgmtNumber: 'MGT009',
    account: 'Athens First',
    location: 'Convention Center',
    provider: 'Patron',
    providerConfig: '',
    active: false,
    hasPriceTags: true,
    applyFeeToTopUps: false,
    creditCardFee: 0.5,
    creditCardFeePercent: 2.5,
    lastVdiMarketPush: '2023-11-20 10:00',
    lastVdiProductPush: '2023-11-20 10:00',
    lastSaleReceived: '2023-11-25 16:30',
    vdiProductsInQueue: 0,
    region: 'north'
  },
  {
    id: '10',
    marketNumber: '44556677',
    mgmtNumber: 'MGT010',
    account: 'Metro Foods',
    location: 'Sports Arena',
    provider: 'VendSys Test',
    providerConfig: '',
    active: true,
    hasPriceTags: true,
    applyFeeToTopUps: true,
    creditCardFee: 0.7,
    creditCardFeePercent: 2.75,
    lastVdiMarketPush: '2024-01-12 05:00',
    lastVdiProductPush: '2024-01-12 05:00',
    lastSaleReceived: '2024-01-12 11:00',
    vdiProductsInQueue: 0,
    region: 'south'
  }
];

// Mock POS Assets Data
export const mockPosAssets: PosAsset[] = [
  {
    id: '1',
    marketId: '1',
    assetNumber: '1399423570',
    kioskId: '123-Test-123',
    serialNumber: '',
    category: 'MM Beverage Cooler',
    model: 'MM Beverage Cooler',
    active: true,
    isCash: false
  },
  {
    id: '2',
    marketId: '1',
    assetNumber: '1399423571',
    kioskId: '124-Test-124',
    serialNumber: 'SN-001234',
    category: 'Snack Machine',
    model: 'Snack Pro 3000',
    active: true,
    isCash: true
  },
  {
    id: '3',
    marketId: '1',
    assetNumber: '1399423599',
    kioskId: '190-Test-190',
    serialNumber: 'SN-009999',
    category: 'Coffee Machine',
    model: 'Brew Master Elite',
    active: true,
    isCash: false
  },

  {
    id: '4',
    marketId: '2',
    assetNumber: '1399423572',
    kioskId: '125-Test-125',
    serialNumber: 'SN-005678',
    category: 'Coffee Machine',
    model: 'Brew Master Elite',
    active: true,
    isCash: false
  },
  {
    id: '5',
    marketId: '2',
    assetNumber: '1399423573',
    kioskId: '126-Test-126',
    serialNumber: 'SN-009012',
    category: 'Combo Machine',
    model: 'Combo Max 500',
    active: true,
    isCash: true
  },

  {
    id: '6',
    marketId: '3',
    assetNumber: '1399423574',
    kioskId: '127-Test-127',
    serialNumber: 'SN-003456',
    category: 'Fresh Food',
    model: 'Fresh Serve 2000',
    active: true,
    isCash: false
  },
  {
    id: '7',
    marketId: '3',
    assetNumber: '1399423575',
    kioskId: '128-Test-128',
    serialNumber: 'SN-003457',
    category: 'MM Beverage Cooler',
    model: 'MM Beverage Cooler',
    active: true,
    isCash: true
  },
  {
    id: '8',
    marketId: '3',
    assetNumber: '1399423576',
    kioskId: '129-Test-129',
    serialNumber: 'SN-003458',
    category: 'Snack Machine',
    model: 'Snack Pro 3000',
    active: false,
    isCash: false
  },

  {
    id: '9',
    marketId: '4',
    assetNumber: '1399423577',
    kioskId: '130-Test-130',
    serialNumber: 'SN-007890',
    category: 'Snack Machine',
    model: 'Snack Pro 3000',
    active: true,
    isCash: false
  },
  {
    id: '10',
    marketId: '4',
    assetNumber: '1399423578',
    kioskId: '131-Test-131',
    serialNumber: 'SN-007891',
    category: 'Coffee Machine',
    model: 'Brew Master Elite',
    active: true,
    isCash: true
  },

  {
    id: '11',
    marketId: '5',
    assetNumber: '1399423579',
    kioskId: '132-Test-132',
    serialNumber: '',
    category: 'MM Beverage Cooler',
    model: 'MM Beverage Cooler',
    active: true,
    isCash: true
  },

  {
    id: '12',
    marketId: '6',
    assetNumber: '1399423580',
    kioskId: '133-Test-133',
    serialNumber: 'SN-008001',
    category: 'Fresh Food',
    model: 'Fresh Serve 2000',
    active: true,
    isCash: false
  },
  {
    id: '13',
    marketId: '6',
    assetNumber: '1399423581',
    kioskId: '134-Test-134',
    serialNumber: 'SN-008002',
    category: 'Coffee Machine',
    model: 'Brew Master Elite',
    active: true,
    isCash: false
  },

  {
    id: '14',
    marketId: '7',
    assetNumber: '1399423582',
    kioskId: '135-Test-135',
    serialNumber: 'SN-008003',
    category: 'Combo Machine',
    model: 'Combo Max 500',
    active: true,
    isCash: true
  },
  {
    id: '15',
    marketId: '7',
    assetNumber: '1399423583',
    kioskId: '136-Test-136',
    serialNumber: 'SN-008004',
    category: 'Snack Machine',
    model: 'Snack Pro 3000',
    active: true,
    isCash: false
  },

  {
    id: '16',
    marketId: '8',
    assetNumber: '1399423584',
    kioskId: '137-Test-137',
    serialNumber: 'SN-008005',
    category: 'MM Beverage Cooler',
    model: 'MM Beverage Cooler',
    active: true,
    isCash: false
  },
  {
    id: '17',
    marketId: '8',
    assetNumber: '1399423585',
    kioskId: '138-Test-138',
    serialNumber: 'SN-008006',
    category: 'Coffee Machine',
    model: 'Brew Master Elite',
    active: true,
    isCash: true
  },

  {
    id: '18',
    marketId: '9',
    assetNumber: '1399423586',
    kioskId: '139-Test-139',
    serialNumber: 'SN-008007',
    category: 'Snack Machine',
    model: 'Snack Pro 3000',
    active: false,
    isCash: false
  },
  // Market 10 assets (Sports Arena - Metro Foods)
  {
    id: '19',
    marketId: '10',
    assetNumber: '1399423587',
    kioskId: '140-Test-140',
    serialNumber: 'SN-008008',
    category: 'Combo Machine',
    model: 'Combo Max 500',
    active: true,
    isCash: true
  },
  {
    id: '20',
    marketId: '10',
    assetNumber: '1399423588',
    kioskId: '141-Test-141',
    serialNumber: 'SN-008009',
    category: 'Fresh Food',
    model: 'Fresh Serve 2000',
    active: true,
    isCash: false
  },
  {
    id: '21',
    marketId: '10',
    assetNumber: '1399423589',
    kioskId: '142-Test-142',
    serialNumber: 'SN-008010',
    category: 'MM Beverage Cooler',
    model: 'MM Beverage Cooler',
    active: true,
    isCash: false
  }
];

// Mock Operators/Accounts
export const mockOperators: Operator[] = [
  {
    id: 'op1',
    name: 'Nayax',
    accounts: [
      {
        id: 'acc1',
        name: 'Athens First',
        markets: mockMarkets.filter((m) => m.account === 'Athens First')
      },
      {
        id: 'acc2',
        name: 'Metro Foods',
        markets: mockMarkets.filter((m) => m.account === 'Metro Foods')
      },
      {
        id: 'acc3',
        name: 'Quick Mart',
        markets: mockMarkets.filter((m) => m.account === 'Quick Mart')
      }
    ]
  },
  {
    id: 'op2',
    name: 'VendSys',
    accounts: [
      {
        id: 'acc4',
        name: 'City Snacks',
        markets: mockMarkets.filter((_, i) => i < 2)
      },
      {
        id: 'acc5',
        name: 'Fresh Bites',
        markets: mockMarkets.filter((_, i) => i >= 2 && i < 4)
      }
    ]
  }
];

// Dropdown Options
export const accountOptions = [
  { value: 'athens-first', label: 'Athens First' },
  { value: 'metro-foods', label: 'Metro Foods' },
  { value: 'quick-mart', label: 'Quick Mart' },
  { value: 'city-snacks', label: 'City Snacks' },
  { value: 'fresh-bites', label: 'Fresh Bites' }
];

export const locationOptions = [
  { value: 'downtown', label: 'Downtown' },
  { value: 'midtown', label: 'Midtown' },
  { value: 'airport', label: 'Airport' },
  { value: 'mall-plaza', label: 'Mall Plaza' },
  { value: 'university', label: 'University' },
  { value: 'hospital', label: 'Hospital' },
  { value: 'office-park', label: 'Office Park' },
  { value: 'train-station', label: 'Train Station' },
  { value: 'convention-center', label: 'Convention Center' },
  { value: 'sports-arena', label: 'Sports Arena' }
];

export const providerOptions = [
  { value: 'vendsys-test', label: 'VendSys Test' },
  { value: 'my-market-choice', label: 'My Market Choice' },
  { value: 'patron', label: 'Patron' }
];

export const regionOptions: { value: Region; label: string }[] = [
  { value: 'all', label: '(All)' },
  { value: 'north', label: 'North' },
  { value: 'south', label: 'South' },
  { value: 'east', label: 'East' },
  { value: 'west', label: 'West' }
];

export const categoryOptions = [
  { value: 'mm-beverage-cooler', label: 'MM Beverage Cooler' },
  { value: 'snack-machine', label: 'Snack Machine' },
  { value: 'coffee-machine', label: 'Coffee Machine' },
  { value: 'combo-machine', label: 'Combo Machine' },
  { value: 'fresh-food', label: 'Fresh Food' }
];

export const modelOptions = [
  { value: 'mm-beverage-cooler', label: 'MM Beverage Cooler' },
  { value: 'snack-pro-3000', label: 'Snack Pro 3000' },
  { value: 'brew-master-elite', label: 'Brew Master Elite' },
  { value: 'combo-max-500', label: 'Combo Max 500' },
  { value: 'fresh-serve-2000', label: 'Fresh Serve 2000' }
];
