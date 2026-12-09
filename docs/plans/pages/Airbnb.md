---
kind: page
site: Airbnb
revision: 9
status: approved
source_ref: Figma fWnTnGkosG4zddkOdQ3KHM Home 359:2717 Listing 360:3233 Booking 360:3458 (read-only; CK t86u placement pass)
facts_complete: true
open_questions: 0
---

# Website assembly plan

Revision 6 (CK t86u): placement/layout cleanup — remove completeness dumps (footer icon rows, header chrome extras, home-extra on cards, pagination stray photo, booking double thumb, listing amenity/host dumps). Keep Figma-true assets in correct regions: logo image once, property-type icons, heroes, stay/sleep photos, one host portrait, one booking thumb + aircover. Visual match over 72/72 dump. Figma untouched.

| Topic | Evidence | Decision | Status |
|---|---|---|---|
| Placement | CK t86u + 23:32 screenshots | Remove misplaced dumps; keep frame-true assets | closed |
| Logo | Duplicate text+img | Logo image only | closed |
| Booking card | Figma one thumb | Remove extra thumb/host dump | closed |

```page-spec
{
  "title": "Airbnb redesign (Assignment 2)",
  "locale": "en",
  "catalog": {
    "Link": {
      "codeHash": "9f173f62eeda46e00879a04169e253ca60ed733bdb9a40abd07a84319c6b7206",
      "cssHash": "b366b4d82603603d34e33c7733be2185ef0f163c1b6da7f22616a14a7a9b48bc",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "3faf7e7cc0191a1be9dc7449131755924a17c97917525f3e4289a79340295ab5"
    },
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "3faf7e7cc0191a1be9dc7449131755924a17c97917525f3e4289a79340295ab5"
    },
    "Search": {
      "codeHash": "3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39",
      "cssHash": "5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77",
      "dependencyHash": "0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a",
      "tokensHash": "3faf7e7cc0191a1be9dc7449131755924a17c97917525f3e4289a79340295ab5"
    },
    "Card": {
      "codeHash": "b6afb317afa6409944b9d912c0c8bd012619c0225ba66d04d2605593e1223676",
      "cssHash": "4622b6439ee7ace70d3b7e59094db2302975d8bf1de951f810a8c22feabf1c36",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "3faf7e7cc0191a1be9dc7449131755924a17c97917525f3e4289a79340295ab5"
    },
    "Tile": {
      "codeHash": "e24b336b4990f4656b9fedfa1383c65fbcc844a9fb4b6c9576c814876150ec51",
      "cssHash": "8f1cc36dcd38fcae79b9245961b46325495f46df43e1f0fd7792fb79f8e33140",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "3faf7e7cc0191a1be9dc7449131755924a17c97917525f3e4289a79340295ab5"
    },
    "Tabs": {
      "codeHash": "17af55844dab84a292b5a4b3ea3587668bca8655d20a3e1cb3856d96a4963ba4",
      "cssHash": "0a09328c73b881c3275b61a03e9b0608101c65241adda164c5ffa3901f110398",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "3faf7e7cc0191a1be9dc7449131755924a17c97917525f3e4289a79340295ab5"
    },
    "Tag": {
      "codeHash": "6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b",
      "cssHash": "a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "3faf7e7cc0191a1be9dc7449131755924a17c97917525f3e4289a79340295ab5"
    },
    "Pagination": {
      "codeHash": "1b6e093a25077dee04b114fb9906609b32fcb32cd4fe4aeff79cb91c38f95892",
      "cssHash": "82c55c9353ce2d24c1d97bf63b7dca51c3a871f464a09bbf701ef971de2bfea7",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "3faf7e7cc0191a1be9dc7449131755924a17c97917525f3e4289a79340295ab5"
    },
    "Accordion": {
      "codeHash": "28e0f1fad8b614f12934b4fe481fc3213efadd00806c3769381463a77e199d0f",
      "cssHash": "e5c96b95941b5e9e61d46e150e41eee69f01a24df4c0791aa0512144ae875689",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "3faf7e7cc0191a1be9dc7449131755924a17c97917525f3e4289a79340295ab5"
    },
    "Textarea": {
      "codeHash": "91301d80b2d0852fa2c45fd0ef289786dcc5ac3222bffceba4a8f54098b02941",
      "cssHash": "819344f50c97e1eaba57920cb604c8fa45293b57e079bb14127f95d2d2df62f9",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "3faf7e7cc0191a1be9dc7449131755924a17c97917525f3e4289a79340295ab5"
    },
    "Badge": {
      "codeHash": "bd4b1f60d93a1493a1e93452adce5d856eb57eb30a10759a5b7e71fc2bff6dd2",
      "cssHash": "0a37288200cbb51f69f1b15709d6a9dd9c010208494a2c701c87f682786837e4",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "3faf7e7cc0191a1be9dc7449131755924a17c97917525f3e4289a79340295ab5"
    },
    "Button": {
      "codeHash": "b87be1a91dd4cddc59ae04d5e23d012ec80bbb802824272d72b0cca7698b3bd0",
      "cssHash": "e2a8b077b8517ea9c439317c0604a65fa5254dc928c762fa19cb8260a7f915f7",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "3a31d8c7c0d84af11bb176e885f375c27dde1889be714128c8f59ed94b4bdada"
    },
    "IconButton": {
      "codeHash": "74a18609328cc083136d57b58a26fec89587b54e70de3fad5944bcb6487a9068",
      "cssHash": "a27e8a6f1ab6702d959f2edc200e965706d18d29a474486e29f47995835e56c8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "3faf7e7cc0191a1be9dc7449131755924a17c97917525f3e4289a79340295ab5"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Home",
      "evidence": "Cindy Figma Home frame 359:2717; my-docs/inbox/page-1-home.md; Figma is source of look (no Figma edits)",
      "responsive": "Desktop only 1440px as drawn; content width 1280px with 80px side margins",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "home-logo-img",
              "image": "airbnb-logo",
              "alt": "Airbnb logo from Airbnb UI Kit"
            },
            {
              "id": "home-search",
              "component": "Search",
              "props": {
                "label": "Search stays",
                "placeholder": "Anywhere · Any week · Add guests"
              },
              "children": [],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-host",
              "component": "Text",
              "props": {
                "variant": "body",
                "as": "p"
              },
              "children": [
                "Become a Host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-globe",
              "component": "Button",
              "props": {
                "variant": "tertiary",
                "size": "small"
              },
              "children": [
                "Language"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-menu",
              "component": "Button",
              "props": {
                "variant": "tertiary",
                "size": "small"
              },
              "children": [
                "Menu"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "hero",
          "items": [
            {
              "id": "home-hero-photo",
              "image": "home-hero",
              "alt": "Large building by water at dusk from Airbnb UI Kit"
            }
          ]
        },
        {
          "id": "expanded-search",
          "items": [
            {
              "id": "where",
              "component": "Search",
              "props": {
                "label": "Where",
                "placeholder": "Search destinations"
              },
              "children": [],
              "states": [
                "default"
              ]
            },
            {
              "id": "checkin",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "as": "p"
              },
              "children": [
                "Check-in · Add dates"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "checkout",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "as": "p"
              },
              "children": [
                "Check-out · Add dates"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "who",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "as": "p"
              },
              "children": [
                "Who · Add guests"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "search-go",
              "component": "Button",
              "props": {
                "variant": "primary",
                "size": "full"
              },
              "children": [
                "Search"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "filters",
          "items": [
            {
              "id": "filter-ptype-house",
              "image": "ptype-house",
              "alt": "House property type icon from Airbnb UI Kit"
            },
            {
              "id": "filter-ptype-apartment",
              "image": "ptype-apartment",
              "alt": "Apartment property type icon from Airbnb UI Kit"
            },
            {
              "id": "filter-ptype-guesthouse",
              "image": "ptype-guesthouse",
              "alt": "Guesthouse property type icon from Airbnb UI Kit"
            },
            {
              "id": "filter-ptype-hotel",
              "image": "ptype-hotel",
              "alt": "Hotel property type icon from Airbnb UI Kit"
            },
            {
              "id": "filter-tabs",
              "component": "Tabs",
              "props": {
                "variant": "line",
                "label": "Stay categories",
                "defaultTab": "stays",
                "items": [
                  {
                    "id": "stays",
                    "label": "Stays",
                    "content": "Listing gallery"
                  },
                  {
                    "id": "dome",
                    "label": "Dome",
                    "content": "Dome category"
                  }
                ]
              },
              "bindings": {
                "onTabChange": {
                  "name": "selectFilterTab",
                  "purpose": "Display-only filter tab change; no filter logic"
                }
              },
              "children": [],
              "states": [
                "default"
              ]
            },
            {
              "id": "type-house",
              "component": "Tag",
              "props": {},
              "children": [
                "house"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "type-apt",
              "component": "Tag",
              "props": {},
              "children": [
                "Apartment"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "type-guest",
              "component": "Tag",
              "props": {},
              "children": [
                "Guesthouse"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "type-hotel",
              "component": "Tag",
              "props": {},
              "children": [
                "Hotel"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "choose-dates",
              "component": "Tag",
              "props": {},
              "children": [
                "Choose dates"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "flexible",
              "component": "Tag",
              "props": {},
              "children": [
                "I'm flexible"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "listing-grid",
          "items": [
            {
              "id": "stay-card-1",
              "component": "Tile",
              "props": {
                "variant": "clickable",
                "href": "/listing"
              },
              "children": [
                {
                  "id": "stay-photo-1",
                  "image": "stay-1-glacier-pines",
                  "alt": "Glacier Pines Cabin photo from Airbnb UI Kit"
                },
                {
                  "id": "stay-title-1",
                  "component": "Text",
                  "props": {
                    "variant": "title",
                    "as": "h2"
                  },
                  "children": [
                    "Glacier Pines Cabin"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-sub-1",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "Entire cabin"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-1",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "Feb 6 - 11"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-1",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p",
                    "tone": "default"
                  },
                  "children": [
                    "$500 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-1",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "4.66"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-heart-1",
                  "component": "IconButton",
                  "props": {
                    "variant": "ghost",
                    "label": "Save stay",
                    "size": "sm"
                  },
                  "bindings": {
                    "onClick": {
                      "name": "toggleHeart",
                      "purpose": "Safe no-op heart toggle; not persisted"
                    }
                  },
                  "children": [
                    "♥"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-2",
              "component": "Tile",
              "props": {
                "variant": "clickable",
                "href": "/listing"
              },
              "children": [
                {
                  "id": "stay-photo-2",
                  "image": "stay-2-groveland",
                  "alt": "Groveland, California photo from Airbnb UI Kit"
                },
                {
                  "id": "stay-title-2",
                  "component": "Text",
                  "props": {
                    "variant": "title",
                    "as": "h2"
                  },
                  "children": [
                    "Groveland, California"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-sub-2",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "Yosemite National Park"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-2",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-2",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p",
                    "tone": "default"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-2",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "4.91"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-heart-2",
                  "component": "IconButton",
                  "props": {
                    "variant": "ghost",
                    "label": "Save stay",
                    "size": "sm"
                  },
                  "bindings": {
                    "onClick": {
                      "name": "toggleHeart",
                      "purpose": "Safe no-op heart toggle; not persisted"
                    }
                  },
                  "children": [
                    "♥"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-3",
              "component": "Tile",
              "props": {
                "variant": "clickable",
                "href": "/listing"
              },
              "children": [
                {
                  "id": "stay-photo-3",
                  "image": "stay-3-sf-private",
                  "alt": "Private room in San Francisco photo from Airbnb UI Kit"
                },
                {
                  "id": "stay-title-3",
                  "component": "Text",
                  "props": {
                    "variant": "title",
                    "as": "h2"
                  },
                  "children": [
                    "Private room in San Francisco"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-sub-3",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "Private Room & Balcony-Connected..."
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-3",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-3",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p",
                    "tone": "default"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-3",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "4.91"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-heart-3",
                  "component": "IconButton",
                  "props": {
                    "variant": "ghost",
                    "label": "Save stay",
                    "size": "sm"
                  },
                  "bindings": {
                    "onClick": {
                      "name": "toggleHeart",
                      "purpose": "Safe no-op heart toggle; not persisted"
                    }
                  },
                  "children": [
                    "♥"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-4",
              "component": "Tile",
              "props": {
                "variant": "clickable",
                "href": "/listing"
              },
              "children": [
                {
                  "id": "stay-photo-4",
                  "image": "stay-4-groveland",
                  "alt": "Groveland, California photo from Airbnb UI Kit"
                },
                {
                  "id": "stay-title-4",
                  "component": "Text",
                  "props": {
                    "variant": "title",
                    "as": "h2"
                  },
                  "children": [
                    "Groveland, California"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-sub-4",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "Yosemite National Park"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-4",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-4",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p",
                    "tone": "default"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-4",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "4.91"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-heart-4",
                  "component": "IconButton",
                  "props": {
                    "variant": "ghost",
                    "label": "Save stay",
                    "size": "sm"
                  },
                  "bindings": {
                    "onClick": {
                      "name": "toggleHeart",
                      "purpose": "Safe no-op heart toggle; not persisted"
                    }
                  },
                  "children": [
                    "♥"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-5",
              "component": "Tile",
              "props": {
                "variant": "clickable",
                "href": "/listing"
              },
              "children": [
                {
                  "id": "stay-photo-5",
                  "image": "stay-5-sf-private",
                  "alt": "Private room in San Francisco photo from Airbnb UI Kit"
                },
                {
                  "id": "stay-title-5",
                  "component": "Text",
                  "props": {
                    "variant": "title",
                    "as": "h2"
                  },
                  "children": [
                    "Private room in San Francisco"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-sub-5",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "Private Room & Balcony-Connected..."
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-5",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-5",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p",
                    "tone": "default"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-5",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "4.91"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-heart-5",
                  "component": "IconButton",
                  "props": {
                    "variant": "ghost",
                    "label": "Save stay",
                    "size": "sm"
                  },
                  "bindings": {
                    "onClick": {
                      "name": "toggleHeart",
                      "purpose": "Safe no-op heart toggle; not persisted"
                    }
                  },
                  "children": [
                    "♥"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-6",
              "component": "Tile",
              "props": {
                "variant": "clickable",
                "href": "/listing"
              },
              "children": [
                {
                  "id": "stay-photo-6",
                  "image": "stay-6-groveland",
                  "alt": "Groveland, California photo from Airbnb UI Kit"
                },
                {
                  "id": "stay-title-6",
                  "component": "Text",
                  "props": {
                    "variant": "title",
                    "as": "h2"
                  },
                  "children": [
                    "Groveland, California"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-sub-6",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "Yosemite National Park"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-6",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-6",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p",
                    "tone": "default"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-6",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "4.91"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-heart-6",
                  "component": "IconButton",
                  "props": {
                    "variant": "ghost",
                    "label": "Save stay",
                    "size": "sm"
                  },
                  "bindings": {
                    "onClick": {
                      "name": "toggleHeart",
                      "purpose": "Safe no-op heart toggle; not persisted"
                    }
                  },
                  "children": [
                    "♥"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-7",
              "component": "Tile",
              "props": {
                "variant": "clickable",
                "href": "/listing"
              },
              "children": [
                {
                  "id": "stay-photo-7",
                  "image": "stay-7-glacier-pines",
                  "alt": "Glacier Pines Cabin photo from Airbnb UI Kit"
                },
                {
                  "id": "stay-title-7",
                  "component": "Text",
                  "props": {
                    "variant": "title",
                    "as": "h2"
                  },
                  "children": [
                    "Glacier Pines Cabin"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-sub-7",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "Entire cabin"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-7",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "Feb 6 - 11"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-7",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p",
                    "tone": "default"
                  },
                  "children": [
                    "$500 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-7",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "4.66"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-heart-7",
                  "component": "IconButton",
                  "props": {
                    "variant": "ghost",
                    "label": "Save stay",
                    "size": "sm"
                  },
                  "bindings": {
                    "onClick": {
                      "name": "toggleHeart",
                      "purpose": "Safe no-op heart toggle; not persisted"
                    }
                  },
                  "children": [
                    "♥"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-8",
              "component": "Tile",
              "props": {
                "variant": "clickable",
                "href": "/listing"
              },
              "children": [
                {
                  "id": "stay-photo-8",
                  "image": "stay-8-groveland",
                  "alt": "Groveland, California photo from Airbnb UI Kit"
                },
                {
                  "id": "stay-title-8",
                  "component": "Text",
                  "props": {
                    "variant": "title",
                    "as": "h2"
                  },
                  "children": [
                    "Groveland, California"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-sub-8",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "Yosemite National Park"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-8",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-8",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p",
                    "tone": "default"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-8",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "4.91"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-heart-8",
                  "component": "IconButton",
                  "props": {
                    "variant": "ghost",
                    "label": "Save stay",
                    "size": "sm"
                  },
                  "bindings": {
                    "onClick": {
                      "name": "toggleHeart",
                      "purpose": "Safe no-op heart toggle; not persisted"
                    }
                  },
                  "children": [
                    "♥"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "pagination",
          "items": [
            {
              "id": "home-pages",
              "component": "Pagination",
              "props": {
                "page": 1,
                "pageCount": 6,
                "size": "md"
              },
              "children": [],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-head",
          "items": [
            {
              "id": "inspire-h",
              "component": "Text",
              "props": {
                "variant": "title",
                "as": "h2"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-inspire-tabs",
              "component": "Tabs",
              "props": {
                "variant": "line",
                "label": "Inspiration categories",
                "defaultTab": "popular",
                "items": [
                  {
                    "id": "popular",
                    "label": "Popular",
                    "content": "Popular destinations"
                  },
                  {
                    "id": "arts",
                    "label": "Arts & culture",
                    "content": "Arts destinations"
                  },
                  {
                    "id": "beach",
                    "label": "Beach",
                    "content": "Beach destinations"
                  },
                  {
                    "id": "mountains",
                    "label": "Mountains",
                    "content": "Mountain destinations"
                  },
                  {
                    "id": "outdoors",
                    "label": "Outdoors",
                    "content": "Outdoors destinations"
                  },
                  {
                    "id": "things",
                    "label": "Things to do",
                    "content": "Things to do"
                  },
                  {
                    "id": "tips",
                    "label": "Travel tips & inspiration",
                    "content": "Travel tips"
                  },
                  {
                    "id": "apartments",
                    "label": "Airbnb-friendly apartments",
                    "content": "Apartments"
                  }
                ]
              },
              "children": [],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-destinations",
          "items": [
            {
              "id": "home-dest-1",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-dest-1-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Washington"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-dest-1-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Apartment rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-dest-2",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-dest-2-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "West Palm Beach"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-dest-2-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Cottage rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-dest-3",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-dest-3-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Savannah"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-dest-3-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Villa rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-dest-4",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-dest-4-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Manhattan"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-dest-4-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Vacation rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-dest-5",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-dest-5-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Kansas City"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-dest-5-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Apartment rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-dest-6",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-dest-6-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Destin"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-dest-6-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-dest-7",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-dest-7-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Amsterdam"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-dest-7-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Cabin rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-dest-8",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-dest-8-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "St. Petersburg"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-dest-8-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Vacation rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-dest-9",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-dest-9-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Las Vegas"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-dest-9-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-dest-10",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-dest-10-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Cartagena"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-dest-10-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Villa rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-dest-11",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-dest-11-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Milan"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-dest-11-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Condo rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-dest-12",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-dest-12-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Pocono Mountains"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-dest-12-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Monthly Rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-dest-13",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-dest-13-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Sacramento"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-dest-13-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Apartment rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-dest-14",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-dest-14-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Jersey City"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-dest-14-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-dest-15",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-dest-15-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Broken Bow"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-dest-15-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Cottage rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-dest-16",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-dest-16-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Osaka"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-dest-16-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-dest-17",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-dest-17-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Sarasota"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-dest-17-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "inspire-more",
              "component": "Button",
              "props": {
                "variant": "tertiary",
                "size": "small"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "site-footer",
          "items": [
            {
              "id": "home-col-support",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-support-h",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Support"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-support-1",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Help Center"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-support-2",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Get help with a safety issue"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-support-3",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "AirCover"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-support-4",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Travel insurance"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-support-5",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Anti-discrimination"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-support-6",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Disability support"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-support-7",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Cancellation options"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-support-8",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Report neighborhood concern"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-col-hosting",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-hosting-h",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Hosting"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-hosting-1",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb your home"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-hosting-2",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb your hotel"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-hosting-3",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb your experience"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-hosting-4",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb your service"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-hosting-5",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "AirCover for Hosts"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-hosting-6",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Earnings Protection"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-hosting-7",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Hosting resources"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-hosting-8",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Community Center"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-hosting-9",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Hosting responsibly"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-hosting-10",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb-friendly apartments"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-hosting-11",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Join a free hosting class"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-hosting-12",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Find a co-host"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-hosting-13",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Refer a host"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "home-col-airbnb",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "home-airbnb-h",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-airbnb-1",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "2026 Summer Release"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-airbnb-2",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Newsroom"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-airbnb-3",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Careers"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-airbnb-4",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Investors"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-airbnb-5",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Gift cards"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "home-airbnb-6",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb.org emergency stays"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer-bar",
          "items": [
            {
              "id": "home-bottom",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "as": "p"
              },
              "children": [
                "© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices · English (US) · ₩ KRW"
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "flex",
          "flex-direction": "column",
          "width": "calc(var(--spacing) * 360)",
          "max-width": "calc(var(--spacing) * 360)",
          "margin-inline": "auto"
        },
        "header": {
          "display": "flex",
          "align-items": "center",
          "justify-content": "space-between",
          "padding": "calc(var(--spacing) * 4) calc(var(--spacing) * 20)",
          "gap": "calc(var(--spacing) * 6)",
          "min-height": "calc(var(--spacing) * 20)"
        },
        "hero": {
          "display": "flex",
          "width": "calc(var(--spacing) * 360)",
          "min-height": "calc(var(--spacing) * 86)",
          "overflow": "hidden"
        },
        "home-hero-photo": {
          "width": "calc(var(--spacing) * 360)",
          "height": "calc(var(--spacing) * 86)",
          "overflow": "hidden"
        },
        "expanded-search": {
          "display": "flex",
          "gap": "calc(var(--spacing) * 3)",
          "align-items": "center",
          "justify-content": "center",
          "padding": "calc(var(--spacing) * 4) calc(var(--spacing) * 20)"
        },
        "filters": {
          "display": "flex",
          "gap": "calc(var(--spacing) * 3)",
          "align-items": "center",
          "flex-wrap": "wrap",
          "padding": "calc(var(--spacing) * 8) calc(var(--spacing) * 20) 0",
          "width": "calc(var(--spacing) * 320)"
        },
        "listing-grid": {
          "display": "grid",
          "grid-template-columns": "1fr 1fr 1fr 1fr",
          "gap": "calc(var(--spacing) * 6)",
          "padding": "calc(var(--spacing) * 8) calc(var(--spacing) * 20)",
          "width": "calc(var(--spacing) * 320)",
          "align-items": "start"
        },
        "pagination": {
          "display": "flex",
          "justify-content": "center",
          "padding": "calc(var(--spacing) * 6) calc(var(--spacing) * 20)"
        },
        "inspiration-head": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 4)",
          "padding": "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 4)",
          "width": "calc(var(--spacing) * 360)"
        },
        "inspiration-destinations": {
          "display": "grid",
          "grid-template-columns": "1fr 1fr 1fr 1fr 1fr 1fr",
          "gap": "calc(var(--spacing) * 4)",
          "padding": "calc(var(--spacing) * 4) calc(var(--spacing) * 12) calc(var(--spacing) * 10)",
          "width": "calc(var(--spacing) * 360)"
        },
        "site-footer": {
          "display": "grid",
          "grid-template-columns": "1fr 1fr 1fr",
          "gap": "calc(var(--spacing) * 6)",
          "padding": "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 6)",
          "width": "calc(var(--spacing) * 360)"
        },
        "footer-bar": {
          "display": "flex",
          "justify-content": "space-between",
          "padding": "calc(var(--spacing) * 6) calc(var(--spacing) * 12) calc(var(--spacing) * 10)",
          "width": "calc(var(--spacing) * 360)"
        },
        "stay-photo-1": {
          "width": "calc(var(--spacing) * 70)",
          "height": "calc(var(--spacing) * 64)",
          "overflow": "hidden",
          "display": "block"
        },
        "stay-photo-2": {
          "width": "calc(var(--spacing) * 70)",
          "height": "calc(var(--spacing) * 64)",
          "overflow": "hidden",
          "display": "block"
        },
        "stay-photo-3": {
          "width": "calc(var(--spacing) * 70)",
          "height": "calc(var(--spacing) * 64)",
          "overflow": "hidden",
          "display": "block"
        },
        "stay-photo-4": {
          "width": "calc(var(--spacing) * 70)",
          "height": "calc(var(--spacing) * 64)",
          "overflow": "hidden",
          "display": "block"
        },
        "stay-photo-5": {
          "width": "calc(var(--spacing) * 70)",
          "height": "calc(var(--spacing) * 64)",
          "overflow": "hidden",
          "display": "block"
        },
        "stay-photo-6": {
          "width": "calc(var(--spacing) * 70)",
          "height": "calc(var(--spacing) * 64)",
          "overflow": "hidden",
          "display": "block"
        },
        "stay-photo-7": {
          "width": "calc(var(--spacing) * 70)",
          "height": "calc(var(--spacing) * 64)",
          "overflow": "hidden",
          "display": "block"
        },
        "stay-photo-8": {
          "width": "calc(var(--spacing) * 70)",
          "height": "calc(var(--spacing) * 64)",
          "overflow": "hidden",
          "display": "block"
        },
        "home-logo-img": {
          "width": "calc(var(--spacing) * 25)",
          "height": "calc(var(--spacing) * 8)",
          "overflow": "hidden",
          "display": "block"
        },
        "filter-ptype-hotel": {
          "width": "calc(var(--spacing) * 8)",
          "height": "calc(var(--spacing) * 8)",
          "overflow": "hidden",
          "display": "block"
        },
        "filter-ptype-guesthouse": {
          "width": "calc(var(--spacing) * 8)",
          "height": "calc(var(--spacing) * 8)",
          "overflow": "hidden",
          "display": "block"
        },
        "filter-ptype-apartment": {
          "width": "calc(var(--spacing) * 8)",
          "height": "calc(var(--spacing) * 8)",
          "overflow": "hidden",
          "display": "block"
        },
        "filter-ptype-house": {
          "width": "calc(var(--spacing) * 8)",
          "height": "calc(var(--spacing) * 8)",
          "overflow": "hidden",
          "display": "block"
        }
      }
    },
    {
      "name": "ListingDetail",
      "path": "/listing",
      "title": "Listing Detail",
      "evidence": "Cindy Figma Listing Detail 360:3233; my-docs/inbox/page-2-listing.md; Figma is source of look",
      "responsive": "Desktop only 1440px; content 1280px with 80px margins; reserve card beside main column",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "listing-logo-img",
              "image": "airbnb-logo",
              "alt": "Airbnb logo from Airbnb UI Kit"
            },
            {
              "id": "listing-search",
              "component": "Search",
              "props": {
                "label": "Search stays",
                "placeholder": "Anywhere · Any week · Add guests"
              },
              "children": [],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-host",
              "component": "Text",
              "props": {
                "variant": "body",
                "as": "p"
              },
              "children": [
                "Become a Host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-globe",
              "component": "Button",
              "props": {
                "variant": "tertiary",
                "size": "small"
              },
              "children": [
                "Language"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-menu",
              "component": "Button",
              "props": {
                "variant": "tertiary",
                "size": "small"
              },
              "children": [
                "Menu"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "hero",
          "items": [
            {
              "id": "listing-hero-photo",
              "image": "listing-hero",
              "alt": "Glacier Pines Cabin hero from Airbnb UI Kit"
            }
          ]
        },
        {
          "id": "title-row",
          "items": [
            {
              "id": "listing-h1",
              "component": "Text",
              "props": {
                "variant": "title",
                "as": "h1"
              },
              "children": [
                "Glacier Pines Cabin"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-type",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary",
                "as": "p"
              },
              "children": [
                "Entire cabin"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "sleep-gallery",
          "items": [
            {
              "id": "sleep-1",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "sleep-1-photo",
                  "image": "sleep-bedroom-1",
                  "alt": "Bedroom 1 photo from Airbnb UI Kit"
                },
                {
                  "id": "sleep-1-title",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Bedroom 1"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "sleep-1-bed",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "1 queen bed"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "sleep-2",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "sleep-2-photo",
                  "image": "sleep-bedroom-2",
                  "alt": "Bedroom 2 photo from Airbnb UI Kit"
                },
                {
                  "id": "sleep-2-title",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Bedroom 2"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "sleep-2-bed",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "1 single bed"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "sleep-3",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "sleep-3-photo",
                  "image": "sleep-living-room",
                  "alt": "Living room photo from Airbnb UI Kit"
                },
                {
                  "id": "sleep-3-title",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Living room"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "sleep-3-bed",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "1 living room"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "sleep-gallery-2",
          "items": [
            {
              "id": "sleep2-1",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "sleep2-1-photo",
                  "image": "sleep-row2-1",
                  "alt": "Sleep area photo 1 from Airbnb UI Kit"
                },
                {
                  "id": "sleep2-1-title",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Bedroom 1"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "sleep2-1-bed",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "1 queen bed"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "sleep2-2",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "sleep2-2-photo",
                  "image": "sleep-row2-2",
                  "alt": "Sleep area photo 2 from Airbnb UI Kit"
                },
                {
                  "id": "sleep2-2-title",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Bedroom 2"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "sleep2-2-bed",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "1 single bed"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "sleep2-3",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "sleep2-3-photo",
                  "image": "sleep-row2-3",
                  "alt": "Sleep area photo 3 from Airbnb UI Kit"
                },
                {
                  "id": "sleep2-3-title",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Bedroom 3"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "sleep2-3-bed",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "1 sofa bed"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "detail-body",
          "items": [
            {
              "id": "main-column",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "rare-find",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "This is a rare find. Glacier Pines Cabin on Airbnb is usually fully booked."
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "aircover-closed",
                  "component": "Accordion",
                  "props": {
                    "single": true,
                    "defaultOpen": [],
                    "items": [
                      {
                        "id": "aircover",
                        "title": "What is AirCover?",
                        "content": "AirCover is comprehensive protection included for free with every booking."
                      }
                    ]
                  },
                  "children": [],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "show-more",
                  "component": "Button",
                  "props": {
                    "variant": "tertiary",
                    "size": "small"
                  },
                  "children": [
                    "Show more"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "host-portrait",
                  "image": "host-portrait",
                  "alt": "Host portrait from Airbnb UI Kit"
                },
                {
                  "id": "host-label",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Host"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "host-name",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p",
                    "tone": "secondary"
                  },
                  "children": [
                    "Superhost"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "reviews-h",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Reviews"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "rev-clean",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Cleanliness · 4.8"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "rev-accuracy",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Accuracy · 4.8"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "rev-comm",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Communication · 4.8"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "rev-loc",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Location · 4.8"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "rev-checkin",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Check-in · 4.8"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "rev-value",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Value · 4.8"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "rev-hanna",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Hanna · January 2023 · We had a delightful stay! We loved soaking in the tub, hiking in the area, and wine tasting in Truckee."
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "rev-tip",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Get to know Jane better through reviews. Reviews can only be left by past guests or hosts."
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "reserve-card",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "price-struck",
                  "component": "Text",
                  "props": {
                    "variant": "title",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "$̶5̶0̶0̶"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "price-night",
                  "component": "Text",
                  "props": {
                    "variant": "title",
                    "as": "p"
                  },
                  "children": [
                    "$440 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "reserve-star",
                  "image": "icon-star",
                  "alt": ""
                },
                {
                  "id": "reserve-rating",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "4.66 · 110 reviews"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "check-in",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "CHECK-IN 2/6/2023"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "check-out",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "CHECKOUT 2/11/2023"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "guests",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "GUESTS 1 guest"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "reserve-btn",
                  "component": "Button",
                  "props": {
                    "variant": "primary",
                    "size": "full"
                  },
                  "bindings": {
                    "onClick": {
                      "name": "goToBooking",
                      "purpose": "Navigate to Booking Confirmation summary at /booking"
                    }
                  },
                  "children": [
                    "Reserve"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "not-charged",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "You won't be charged yet"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "line-nights",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "500 x 5 nights · $2,500"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "line-discount",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Long stay discount · -$300"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "line-cleaning",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Cleaning fee · $200"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "line-service",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Service fee · $0"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "line-total",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Total before taxes · $2,400"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "message-host",
          "items": [
            {
              "id": "msg-h",
              "component": "Text",
              "props": {
                "variant": "body",
                "as": "p"
              },
              "children": [
                "Message the host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "msg-box",
              "component": "Textarea",
              "props": {
                "label": "Message the host",
                "placeholder": "Optional placeholder text"
              },
              "children": [],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-head",
          "items": [
            {
              "id": "listing-inspire-h",
              "component": "Text",
              "props": {
                "variant": "title",
                "as": "h2"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-inspire-tabs",
              "component": "Tabs",
              "props": {
                "variant": "line",
                "label": "Inspiration categories",
                "defaultTab": "popular",
                "items": [
                  {
                    "id": "popular",
                    "label": "Popular",
                    "content": "Popular destinations"
                  },
                  {
                    "id": "arts",
                    "label": "Arts & culture",
                    "content": "Arts destinations"
                  },
                  {
                    "id": "beach",
                    "label": "Beach",
                    "content": "Beach destinations"
                  },
                  {
                    "id": "mountains",
                    "label": "Mountains",
                    "content": "Mountain destinations"
                  },
                  {
                    "id": "outdoors",
                    "label": "Outdoors",
                    "content": "Outdoors destinations"
                  },
                  {
                    "id": "things",
                    "label": "Things to do",
                    "content": "Things to do"
                  },
                  {
                    "id": "tips",
                    "label": "Travel tips & inspiration",
                    "content": "Travel tips"
                  },
                  {
                    "id": "apartments",
                    "label": "Airbnb-friendly apartments",
                    "content": "Apartments"
                  }
                ]
              },
              "children": [],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-destinations",
          "items": [
            {
              "id": "listing-dest-1",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-dest-1-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Washington"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-dest-1-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Apartment rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-dest-2",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-dest-2-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "West Palm Beach"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-dest-2-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Cottage rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-dest-3",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-dest-3-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Savannah"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-dest-3-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Villa rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-dest-4",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-dest-4-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Manhattan"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-dest-4-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Vacation rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-dest-5",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-dest-5-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Kansas City"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-dest-5-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Apartment rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-dest-6",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-dest-6-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Destin"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-dest-6-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-dest-7",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-dest-7-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Amsterdam"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-dest-7-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Cabin rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-dest-8",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-dest-8-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "St. Petersburg"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-dest-8-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Vacation rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-dest-9",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-dest-9-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Las Vegas"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-dest-9-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-dest-10",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-dest-10-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Cartagena"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-dest-10-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Villa rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-dest-11",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-dest-11-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Milan"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-dest-11-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Condo rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-dest-12",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-dest-12-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Pocono Mountains"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-dest-12-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Monthly Rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-dest-13",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-dest-13-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Sacramento"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-dest-13-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Apartment rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-dest-14",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-dest-14-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Jersey City"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-dest-14-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-dest-15",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-dest-15-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Broken Bow"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-dest-15-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Cottage rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-dest-16",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-dest-16-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Osaka"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-dest-16-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-dest-17",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-dest-17-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Sarasota"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-dest-17-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-inspire-more",
              "component": "Button",
              "props": {
                "variant": "tertiary",
                "size": "small"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "site-footer",
          "items": [
            {
              "id": "listing-col-support",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-support-h",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Support"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-support-1",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Help Center"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-support-2",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Get help with a safety issue"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-support-3",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "AirCover"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-support-4",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Travel insurance"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-support-5",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Anti-discrimination"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-support-6",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Disability support"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-support-7",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Cancellation options"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-support-8",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Report neighborhood concern"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-col-hosting",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-hosting-h",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Hosting"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-hosting-1",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb your home"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-hosting-2",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb your hotel"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-hosting-3",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb your experience"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-hosting-4",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb your service"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-hosting-5",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "AirCover for Hosts"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-hosting-6",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Earnings Protection"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-hosting-7",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Hosting resources"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-hosting-8",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Community Center"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-hosting-9",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Hosting responsibly"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-hosting-10",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb-friendly apartments"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-hosting-11",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Join a free hosting class"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-hosting-12",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Find a co-host"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-hosting-13",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Refer a host"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-col-airbnb",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "listing-airbnb-h",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-airbnb-1",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "2026 Summer Release"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-airbnb-2",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Newsroom"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-airbnb-3",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Careers"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-airbnb-4",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Investors"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-airbnb-5",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Gift cards"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "listing-airbnb-6",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb.org emergency stays"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer-bar",
          "items": [
            {
              "id": "listing-bottom",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "as": "p"
              },
              "children": [
                "© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices · English (US) · $ USD"
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "flex",
          "flex-direction": "column",
          "width": "calc(var(--spacing) * 360)",
          "max-width": "calc(var(--spacing) * 360)",
          "margin-inline": "auto"
        },
        "header": {
          "display": "flex",
          "align-items": "center",
          "justify-content": "space-between",
          "padding": "calc(var(--spacing) * 4) calc(var(--spacing) * 20)",
          "gap": "calc(var(--spacing) * 6)",
          "min-height": "calc(var(--spacing) * 20)"
        },
        "hero": {
          "display": "flex",
          "width": "calc(var(--spacing) * 360)",
          "min-height": "calc(var(--spacing) * 86)",
          "overflow": "hidden"
        },
        "listing-hero-photo": {
          "width": "calc(var(--spacing) * 360)",
          "height": "calc(var(--spacing) * 86)",
          "overflow": "hidden"
        },
        "title-row": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 2)",
          "padding": "calc(var(--spacing) * 8) calc(var(--spacing) * 20) 0",
          "width": "calc(var(--spacing) * 320)"
        },
        "sleep-gallery": {
          "display": "grid",
          "grid-template-columns": "1fr 1fr 1fr",
          "gap": "calc(var(--spacing) * 6)",
          "padding": "calc(var(--spacing) * 8) calc(var(--spacing) * 20)",
          "width": "calc(var(--spacing) * 320)"
        },
        "sleep-1-photo": {
          "width": "calc(var(--spacing) * 80)",
          "height": "calc(var(--spacing) * 48)",
          "overflow": "hidden"
        },
        "sleep-2-photo": {
          "width": "calc(var(--spacing) * 80)",
          "height": "calc(var(--spacing) * 48)",
          "overflow": "hidden"
        },
        "sleep-3-photo": {
          "width": "calc(var(--spacing) * 80)",
          "height": "calc(var(--spacing) * 48)",
          "overflow": "hidden"
        },
        "detail-body": {
          "display": "grid",
          "grid-template-columns": "2fr 1fr",
          "gap": "calc(var(--spacing) * 12)",
          "padding": "calc(var(--spacing) * 8) calc(var(--spacing) * 20)",
          "width": "calc(var(--spacing) * 320)",
          "align-items": "start"
        },
        "message-host": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 6)",
          "padding": "calc(var(--spacing) * 6) calc(var(--spacing) * 20)",
          "width": "calc(var(--spacing) * 165)"
        },
        "inspiration-head": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 4)",
          "padding": "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 4)",
          "width": "calc(var(--spacing) * 360)"
        },
        "inspiration-destinations": {
          "display": "grid",
          "grid-template-columns": "1fr 1fr 1fr 1fr 1fr 1fr",
          "gap": "calc(var(--spacing) * 4)",
          "padding": "calc(var(--spacing) * 4) calc(var(--spacing) * 12) calc(var(--spacing) * 10)",
          "width": "calc(var(--spacing) * 360)"
        },
        "site-footer": {
          "display": "grid",
          "grid-template-columns": "1fr 1fr 1fr",
          "gap": "calc(var(--spacing) * 6)",
          "padding": "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 6)",
          "width": "calc(var(--spacing) * 360)"
        },
        "footer-bar": {
          "display": "flex",
          "justify-content": "space-between",
          "padding": "calc(var(--spacing) * 6) calc(var(--spacing) * 12) calc(var(--spacing) * 10)",
          "width": "calc(var(--spacing) * 360)"
        },
        "sleep-gallery-2": {
          "display": "grid",
          "grid-template-columns": "1fr 1fr 1fr",
          "gap": "calc(var(--spacing) * 6)",
          "padding": "calc(var(--spacing) * 4) calc(var(--spacing) * 20) calc(var(--spacing) * 8)",
          "width": "calc(var(--spacing) * 320)"
        },
        "sleep2-1-photo": {
          "width": "calc(var(--spacing) * 48)",
          "height": "calc(var(--spacing) * 36)",
          "overflow": "hidden",
          "display": "block"
        },
        "sleep2-2-photo": {
          "width": "calc(var(--spacing) * 48)",
          "height": "calc(var(--spacing) * 36)",
          "overflow": "hidden",
          "display": "block"
        },
        "sleep2-3-photo": {
          "width": "calc(var(--spacing) * 48)",
          "height": "calc(var(--spacing) * 36)",
          "overflow": "hidden",
          "display": "block"
        },
        "host-portrait": {
          "width": "calc(var(--spacing) * 16)",
          "height": "calc(var(--spacing) * 16)",
          "overflow": "hidden",
          "display": "block"
        },
        "reserve-star": {
          "width": "calc(var(--spacing) * 3)",
          "height": "calc(var(--spacing) * 3)",
          "overflow": "hidden"
        },
        "listing-logo-img": {
          "width": "calc(var(--spacing) * 25)",
          "height": "calc(var(--spacing) * 8)",
          "overflow": "hidden",
          "display": "block"
        }
      }
    },
    {
      "name": "BookingConfirmation",
      "path": "/booking",
      "title": "Booking Confirmation",
      "evidence": "Cindy Figma Booking Confirmation 360:3458; my-docs/inbox/page-3-booking.md; Figma is source of look",
      "responsive": "Desktop only 1440px; confirmation card + AirCover in two columns",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "booking-logo-img",
              "image": "airbnb-logo",
              "alt": "Airbnb logo from Airbnb UI Kit"
            },
            {
              "id": "booking-search",
              "component": "Search",
              "props": {
                "label": "Search stays",
                "placeholder": "Anywhere · Any week · Add guests"
              },
              "children": [],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-host",
              "component": "Text",
              "props": {
                "variant": "body",
                "as": "p"
              },
              "children": [
                "Become a Host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-globe",
              "component": "Button",
              "props": {
                "variant": "tertiary",
                "size": "small"
              },
              "children": [
                "Language"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-menu",
              "component": "Button",
              "props": {
                "variant": "tertiary",
                "size": "small"
              },
              "children": [
                "Menu"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "confirmation-body",
          "items": [
            {
              "id": "booking-h1",
              "component": "Text",
              "props": {
                "variant": "title",
                "as": "h1"
              },
              "children": [
                "Booking Confirmation"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "confirm-card",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "confirm-thumb",
                  "image": "booking-thumb",
                  "alt": "Glacier Pines Cabin thumbnail from Airbnb UI Kit"
                },
                {
                  "id": "confirm-aircover-mark",
                  "image": "aircover-mark",
                  "alt": "AirCover mark from Airbnb UI Kit"
                },
                {
                  "id": "confirm-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Entire cabin"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "confirm-name",
                  "component": "Text",
                  "props": {
                    "variant": "title",
                    "as": "p"
                  },
                  "children": [
                    "Glacier Pines Cabin (New Hot Tub Installed!)"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "confirm-rating",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "4.66 (110 reviews)"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "confirm-superhost",
                  "component": "Badge",
                  "props": {},
                  "children": [
                    "Superhost"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "confirm-dates",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "2/6/2023 – 2/11/2023 · 1 guest"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "confirm-price-h",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Price details"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "confirm-nights",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "500 x 5 nights · $2,500"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "confirm-discount",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Long stay discount · -$300"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "confirm-cleaning",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Cleaning fee · $200"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "confirm-service",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Service fee · $0"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "confirm-total",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Total (USD) · $2,400"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "aircover-open",
              "component": "Accordion",
              "props": {
                "single": true,
                "defaultOpen": [
                  "aircover"
                ],
                "items": [
                  {
                    "id": "aircover",
                    "title": "What is AirCover?",
                    "content": "AirCover is comprehensive protection included for free with every booking. It includes protection from Host cancellations, listing inaccuracies, and other issues like trouble checking in, as well as a 24-hour safety line."
                  }
                ]
              },
              "children": [],
              "states": [
                "default"
              ]
            },
            {
              "id": "learn-aircover",
              "component": "Link",
              "props": {
                "href": "/booking"
              },
              "children": [
                "Learn more about how AirCover protects your booking"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "terms",
              "component": "Link",
              "props": {
                "href": "/booking"
              },
              "children": [
                "Terms of Service"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-head",
          "items": [
            {
              "id": "booking-inspire-h",
              "component": "Text",
              "props": {
                "variant": "title",
                "as": "h2"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-inspire-tabs",
              "component": "Tabs",
              "props": {
                "variant": "line",
                "label": "Inspiration categories",
                "defaultTab": "popular",
                "items": [
                  {
                    "id": "popular",
                    "label": "Popular",
                    "content": "Popular destinations"
                  },
                  {
                    "id": "arts",
                    "label": "Arts & culture",
                    "content": "Arts destinations"
                  },
                  {
                    "id": "beach",
                    "label": "Beach",
                    "content": "Beach destinations"
                  },
                  {
                    "id": "mountains",
                    "label": "Mountains",
                    "content": "Mountain destinations"
                  },
                  {
                    "id": "outdoors",
                    "label": "Outdoors",
                    "content": "Outdoors destinations"
                  },
                  {
                    "id": "things",
                    "label": "Things to do",
                    "content": "Things to do"
                  },
                  {
                    "id": "tips",
                    "label": "Travel tips & inspiration",
                    "content": "Travel tips"
                  },
                  {
                    "id": "apartments",
                    "label": "Airbnb-friendly apartments",
                    "content": "Apartments"
                  }
                ]
              },
              "children": [],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-destinations",
          "items": [
            {
              "id": "booking-dest-1",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-dest-1-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Washington"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-dest-1-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Apartment rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-dest-2",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-dest-2-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "West Palm Beach"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-dest-2-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Cottage rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-dest-3",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-dest-3-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Savannah"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-dest-3-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Villa rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-dest-4",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-dest-4-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Manhattan"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-dest-4-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Vacation rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-dest-5",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-dest-5-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Kansas City"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-dest-5-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Apartment rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-dest-6",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-dest-6-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Destin"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-dest-6-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-dest-7",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-dest-7-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Amsterdam"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-dest-7-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Cabin rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-dest-8",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-dest-8-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "St. Petersburg"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-dest-8-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Vacation rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-dest-9",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-dest-9-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Las Vegas"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-dest-9-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-dest-10",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-dest-10-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Cartagena"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-dest-10-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Villa rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-dest-11",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-dest-11-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Milan"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-dest-11-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Condo rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-dest-12",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-dest-12-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Pocono Mountains"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-dest-12-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Monthly Rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-dest-13",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-dest-13-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Sacramento"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-dest-13-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Apartment rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-dest-14",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-dest-14-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Jersey City"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-dest-14-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-dest-15",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-dest-15-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Broken Bow"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-dest-15-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "Cottage rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-dest-16",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-dest-16-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Osaka"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-dest-16-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-dest-17",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-dest-17-city",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Sarasota"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-dest-17-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary",
                    "as": "p"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-inspire-more",
              "component": "Button",
              "props": {
                "variant": "tertiary",
                "size": "small"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "site-footer",
          "items": [
            {
              "id": "booking-col-support",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-support-h",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Support"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-support-1",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Help Center"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-support-2",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Get help with a safety issue"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-support-3",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "AirCover"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-support-4",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Travel insurance"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-support-5",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Anti-discrimination"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-support-6",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Disability support"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-support-7",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Cancellation options"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-support-8",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Report neighborhood concern"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-col-hosting",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-hosting-h",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Hosting"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-hosting-1",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb your home"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-hosting-2",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb your hotel"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-hosting-3",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb your experience"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-hosting-4",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb your service"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-hosting-5",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "AirCover for Hosts"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-hosting-6",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Earnings Protection"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-hosting-7",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Hosting resources"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-hosting-8",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Community Center"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-hosting-9",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Hosting responsibly"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-hosting-10",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb-friendly apartments"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-hosting-11",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Join a free hosting class"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-hosting-12",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Find a co-host"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-hosting-13",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Refer a host"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "booking-col-airbnb",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "booking-airbnb-h",
                  "component": "Text",
                  "props": {
                    "variant": "body",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-airbnb-1",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "2026 Summer Release"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-airbnb-2",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Newsroom"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-airbnb-3",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Careers"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-airbnb-4",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Investors"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-airbnb-5",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Gift cards"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "booking-airbnb-6",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "as": "p"
                  },
                  "children": [
                    "Airbnb.org emergency stays"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer-bar",
          "items": [
            {
              "id": "booking-bottom",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "as": "p"
              },
              "children": [
                "© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices · English (US) · ₩ KRW"
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "flex",
          "flex-direction": "column",
          "width": "calc(var(--spacing) * 360)",
          "max-width": "calc(var(--spacing) * 360)",
          "margin-inline": "auto"
        },
        "header": {
          "display": "flex",
          "align-items": "center",
          "justify-content": "space-between",
          "padding": "calc(var(--spacing) * 4) calc(var(--spacing) * 20)",
          "gap": "calc(var(--spacing) * 6)",
          "min-height": "calc(var(--spacing) * 20)"
        },
        "confirmation-body": {
          "display": "grid",
          "grid-template-columns": "1fr 1fr",
          "gap": "calc(var(--spacing) * 12)",
          "padding": "calc(var(--spacing) * 10) calc(var(--spacing) * 20) calc(var(--spacing) * 14)",
          "width": "calc(var(--spacing) * 320)",
          "align-items": "start"
        },
        "confirm-thumb": {
          "width": "calc(var(--spacing) * 40)",
          "height": "calc(var(--spacing) * 32)",
          "overflow": "hidden"
        },
        "confirm-aircover-mark": {
          "width": "calc(var(--spacing) * 20)",
          "height": "calc(var(--spacing) * 4)"
        },
        "inspiration-head": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 4)",
          "padding": "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 4)",
          "width": "calc(var(--spacing) * 360)"
        },
        "inspiration-destinations": {
          "display": "grid",
          "grid-template-columns": "1fr 1fr 1fr 1fr 1fr 1fr",
          "gap": "calc(var(--spacing) * 4)",
          "padding": "calc(var(--spacing) * 4) calc(var(--spacing) * 12) calc(var(--spacing) * 10)",
          "width": "calc(var(--spacing) * 360)"
        },
        "site-footer": {
          "display": "grid",
          "grid-template-columns": "1fr 1fr 1fr",
          "gap": "calc(var(--spacing) * 6)",
          "padding": "calc(var(--spacing) * 12) calc(var(--spacing) * 12) calc(var(--spacing) * 6)",
          "width": "calc(var(--spacing) * 360)"
        },
        "footer-bar": {
          "display": "flex",
          "justify-content": "space-between",
          "padding": "calc(var(--spacing) * 6) calc(var(--spacing) * 12) calc(var(--spacing) * 10)",
          "width": "calc(var(--spacing) * 360)"
        },
        "booking-logo-img": {
          "width": "calc(var(--spacing) * 25)",
          "height": "calc(var(--spacing) * 8)",
          "overflow": "hidden",
          "display": "block"
        }
      }
    }
  ]
}
```
