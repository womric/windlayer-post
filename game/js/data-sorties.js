// The 6 sorties of the season. dist is metres of route; rings/spires are event
// counts placed by world-events; wind scales every layer's tailwind.
WP.SORTIES = [
  { region: 0, dist: 2400, rings: 5, spires: 4, wind: 1.0,
    from: { en: 'Ember Dock', zh: '余烬码头' }, to: { en: 'Terrace Post', zh: '梯田驿站' },
    cargo: { en: 'Seed tea for the terraces', zh: '给梯田的茶种' } },
  { region: 0, dist: 2700, rings: 6, spires: 6, wind: 1.05,
    from: { en: 'Terrace Post', zh: '梯田驿站' }, to: { en: 'Lantern Quay', zh: '灯笼埠' },
    cargo: { en: 'Festival lantern oil', zh: '节庆灯油' } },
  { region: 1, dist: 3000, rings: 7, spires: 7, wind: 1.1,
    from: { en: 'Lantern Quay', zh: '灯笼埠' }, to: { en: 'Mistbell Tower', zh: '雾铃塔' },
    cargo: { en: 'Fever medicine, keep dry', zh: '退烧药，勿受潮' } },
  { region: 1, dist: 3300, rings: 8, spires: 9, wind: 1.15,
    from: { en: 'Mistbell Tower', zh: '雾铃塔' }, to: { en: 'Gullroost Relay', zh: '鸥栖中继站' },
    cargo: { en: 'Charts of the new narrows', zh: '新水道海图' } },
  { region: 2, dist: 3600, rings: 9, spires: 10, wind: 1.25,
    from: { en: 'Gullroost Relay', zh: '鸥栖中继站' }, to: { en: 'Stormwatch Post', zh: '观暴驿站' },
    cargo: { en: 'Spare de-ice boots & letters', zh: '备用除冰套与信件' } },
  { region: 2, dist: 4000, rings: 10, spires: 12, wind: 1.35,
    from: { en: 'Stormwatch Post', zh: '观暴驿站' }, to: { en: 'Last Light Station', zh: '最后一站·长明' },
    cargo: { en: 'The last mail before the seal', zh: '封天前的最后一批邮件' } }
];
