// Prebuilt archive data. Generated for the static Joan Baez archive.
// Album/track titles are factual discography data. Chinese interpretations are
// original summaries with short key-line quotations only; no full lyrics.

export type AlbumType = 'studio' | 'live' | 'soundtrack';

export interface ArchiveAlbum {
  id: string;
  title: string;
  year: number;
  type: AlbumType;
  tracks: string[];
}

export interface TrackDetail {
  title: string;
  songwriters: string[];
  theme_zh: string;
  interpretation_zh: string;
  key_line_en: string;
  key_line_zh: string;
  listening_note_zh: string;
  sources: string[];
}

export const ALBUMS: ArchiveAlbum[] = [
  {
    "id": "folksingers-round-harvard-square",
    "title": "Folksingers 'Round Harvard Square",
    "year": 1959,
    "type": "studio",
    "tracks": [
      "On the Banks of the Ohio",
      "O What a Beautiful City",
      "Sail Away Ladies",
      "Black Is the Color",
      "Lowlands",
      "What You Gonna Call Your Pretty Little Baby",
      "Kitty",
      "So Soon in the Morning",
      "Careless Love",
      "Le Cheval dans la baignoire (The Horse in the Bathtub)",
      "John Henry",
      "Travellin' Shoes",
      "The Bold Soldier",
      "Walie Walie",
      "Rejected Lover",
      "Astrapsen (The Sun Is Risen)",
      "Lass from the Low Country",
      "Don't Weep After Me"
    ]
  },
  {
    "id": "joan-baez",
    "title": "Joan Baez",
    "year": 1960,
    "type": "studio",
    "tracks": [
      "Silver Dagger",
      "East Virginia",
      "Fare Thee Well (Ten Thousand Miles)",
      "House of the Rising Sun",
      "All My Trials",
      "Wildwood Flower",
      "Donna Donna",
      "John Riley",
      "Rake and Rambling Boy",
      "Little Moses",
      "Mary Hamilton",
      "Henry Martin",
      "El Preso Número Nueve"
    ]
  },
  {
    "id": "joan-baez-vol-2",
    "title": "Joan Baez, Vol. 2",
    "year": 1961,
    "type": "studio",
    "tracks": [
      "Wagoner's Lad",
      "The Trees They Do Grow High",
      "The Lily of the West",
      "Silkie",
      "Engine 143",
      "Once I Knew a Pretty Girl",
      "Lonesome Road",
      "Banks of the Ohio",
      "Pal of Mine",
      "Barbara Allen",
      "The Cherry Tree Carol",
      "Old Blue",
      "Railroad Boy",
      "Plaisir d'Amour"
    ]
  },
  {
    "id": "joan-baez-in-concert",
    "title": "Joan Baez in Concert",
    "year": 1962,
    "type": "live",
    "tracks": [
      "Babe, I'm Gonna Leave You",
      "Geordie",
      "Copper Kettle",
      "Kumbaya",
      "What Have They Done to the Rain",
      "Black Is the Color of My True Love's Hair",
      "Danger Waters",
      "Gospel Ship",
      "The House Carpenter",
      "Pretty Boy Floyd",
      "Lady Mary",
      "Até Amanhã",
      "Matty Groves"
    ]
  },
  {
    "id": "joan-baez-in-concert-part-2",
    "title": "Joan Baez in Concert, Part 2",
    "year": 1963,
    "type": "live",
    "tracks": [
      "Once I Had a Sweetheart",
      "Jack-a-Roe",
      "Don't Think Twice It's Alright",
      "We Shall Overcome",
      "Portland Town",
      "Queen of Hearts",
      "Manhã de Carnaval / Te Ador",
      "Long Black Veil",
      "Fennario",
      "'Nu Bello Cardillo",
      "With God on Our Side",
      "Three Fishers",
      "Hush Little Baby",
      "Battle Hymn of the Republic"
    ]
  },
  {
    "id": "joan-baez-in-san-francisco",
    "title": "Joan Baez in San Francisco",
    "year": 1964,
    "type": "live",
    "tracks": [
      "Island in the Sun",
      "Water Boy",
      "Annie Had a Baby",
      "Oh Freedom",
      "Man Smart, Woman Smarter",
      "Scarlet Ribbons",
      "Dark as a Dungeon",
      "Told My Captain",
      "Young Blood",
      "I Gave My Love a Cherry",
      "La Bamba",
      "Every Night"
    ]
  },
  {
    "id": "joan-baez-5",
    "title": "Joan Baez/5",
    "year": 1964,
    "type": "studio",
    "tracks": [
      "There but for Fortune",
      "Stewball",
      "It Ain't Me Babe",
      "The Death of Queen Jane",
      "Bachianas Brasileiras No. 5: Aria",
      "Go 'Way from My Window",
      "I Still Miss Someone",
      "When You Hear Them Cuckoos Hollerin'",
      "Birmingham Sunday",
      "So We'll Go No More A-Roving",
      "O'Cangaceiro",
      "The Unquiet Grave"
    ]
  },
  {
    "id": "farewell-angelina",
    "title": "Farewell, Angelina",
    "year": 1965,
    "type": "studio",
    "tracks": [
      "Farewell, Angelina",
      "Daddy, You Been on My Mind",
      "It's All Over Now, Baby Blue",
      "The Wild Mountain Thyme",
      "Ranger's Command",
      "Colours",
      "A Satisfied Mind",
      "The River in the Pines",
      "Pauvre Ruteboeuf",
      "Sagt Mir wo die Blumen sind",
      "A Hard Rain's A-Gonna Fall"
    ]
  },
  {
    "id": "noel",
    "title": "Noël",
    "year": 1966,
    "type": "studio",
    "tracks": [
      "O Come, O Come, Emmanuel",
      "Coventry Carol",
      "Good King Wenceslas",
      "The Little Drummer Boy",
      "I Wonder as I Wander",
      "Bring a Torch, Jeanette, Isabella",
      "Down in Yon Forest",
      "The Carol of the Birds",
      "Angels We Have Heard on High",
      "Ave Maria",
      "Mary's Wandering",
      "Deck the Halls",
      "Away in a Manger",
      "Adeste Fidelis",
      "Cantique de Noël (O Holy Night)",
      "What Child Is This",
      "Silent Night"
    ]
  },
  {
    "id": "joan",
    "title": "Joan",
    "year": 1967,
    "type": "studio",
    "tracks": [
      "Be Not Too Hard",
      "Eleanor Rigby",
      "Turquoise",
      "La Colombe (The Dove)",
      "Dangling Conversation",
      "The Lady Came from Baltimore",
      "North",
      "Children of Darkness",
      "The Greenwood Side",
      "If You Were a Carpenter",
      "Annabel Lee",
      "Saigon Bride"
    ]
  },
  {
    "id": "any-day-now",
    "title": "Any Day Now",
    "year": 1968,
    "type": "studio",
    "tracks": [
      "Love Minus Zero/No Limit",
      "North Country Blues",
      "You Ain't Goin' Nowhere",
      "Drifter's Escape",
      "I Pity the Poor Immigrant",
      "Tears of Rage",
      "Sad Eyed Lady of the Lowlands",
      "Love Is Just a Four-Letter Word",
      "I Dreamed I Saw St. Augustine",
      "Walls of Red Wing",
      "Dear Landlord",
      "One Too Many Mornings",
      "I Shall Be Released",
      "Boots of Spanish Leather",
      "Walkin' Down the Line",
      "Restless Farewell"
    ]
  },
  {
    "id": "baptism-a-journey-through-our-time",
    "title": "Baptism: A Journey Through Our Time",
    "year": 1968,
    "type": "studio",
    "tracks": [
      "Old Welsh Song",
      "I Saw the Vision of Armies",
      "Minister of War",
      "Song in the Blood",
      "Casida of the Lament",
      "Of the Dark Past (Ecce Puer)",
      "London",
      "In Guernica",
      "Who Murdered the Minutes",
      "Oh, Little Child",
      "No Man Is an Iland",
      "From Portrait of the Artist as a Young Man",
      "All the Pretty Little Horses",
      "Childhood III",
      "The Magic Wood",
      "Poems from the Japanese",
      "Colours",
      "All in Green Went My Love Riding",
      "Gacela of the Dark Death",
      "The Parable of the Old Man and the Young",
      "Evil",
      "Epitaph for a Poet",
      "Old Welsh Song"
    ]
  },
  {
    "id": "david-s-album",
    "title": "David's Album",
    "year": 1969,
    "type": "studio",
    "tracks": [
      "If I Knew",
      "Rock Salt and Nails",
      "Glad Bluebird of Happiness",
      "Green, Green Grass of Home",
      "Will the Circle Be Unbroken",
      "The Tramp on the Street",
      "Poor Wayfaring Stranger",
      "Just a Closer Walk with Thee",
      "Hickory Wind",
      "My Home's Across the Blue Ridge Mountains"
    ]
  },
  {
    "id": "joan-baez-in-italy",
    "title": "Joan Baez In Italy",
    "year": 1969,
    "type": "live",
    "tracks": [
      "Farewel Angelina",
      "Oh! Freedom",
      "Yesterday",
      "Blowin' in the Wind",
      "There But for Fortune",
      "Kumbaya",
      "A City Called Heaven",
      "Saigon Bridge",
      "It's All Over Now, Baby Blue",
      "Where Have All the Flowers Gone",
      "God's On Our Side",
      "(We Want Our) Freedom Now",
      "We Shall Overcome",
      "Dona Dona",
      "C'Era Un Ragazzo Che Come Me Amava I Beatles E I Rolling Stones"
    ]
  },
  {
    "id": "one-day-at-a-time",
    "title": "One Day at a Time",
    "year": 1970,
    "type": "studio",
    "tracks": [
      "Sweet Sir Galahad",
      "No Expectations",
      "Long Black Veil",
      "Ghetto",
      "Carry It On",
      "Take Me Back to the Sweet Sunny South",
      "Seven Bridges Road",
      "Jolie Blonde",
      "Joe Hill",
      "A Song for David",
      "(I Live) One Day at a Time"
    ]
  },
  {
    "id": "blessed-are",
    "title": "Blessed Are...",
    "year": 1971,
    "type": "studio",
    "tracks": [
      "Blessed Are...",
      "The Night They Drove Old Dixie Down",
      "Salt of the Earth",
      "Three Horses",
      "The Brand New Tennessee Waltz",
      "Last, Lonely and Wretched",
      "Lincoln Freed Me Today (The Slave)",
      "Outside the Nashville City Limits",
      "San Francisco Mabel Joy",
      "When Time Is Stolen",
      "Heaven Help Us All",
      "Angeline",
      "Help Me Make It Through the Night",
      "Let It Be",
      "Put Your Hand in the Hand",
      "Gabriel and Me",
      "Milanese Waltz / Marie Flore",
      "The Hitchhikers' Song",
      "The 33rd of August",
      "Fifteen Months",
      "Maria Dolores",
      "Plane Wreck at Los Gatos (Deportee)"
    ]
  },
  {
    "id": "carry-it-on",
    "title": "Carry It On",
    "year": 1971,
    "type": "soundtrack",
    "tracks": [
      "Oh Happy Day",
      "Carry It On",
      "In Forty Days",
      "Hickory Wind",
      "The Last Thing on My Mind",
      "Life Is Sacred",
      "Joe Hill",
      "I Shall Be Released",
      "Do Right Woman, Do Right Man",
      "Love Is Just a Four-Letter Word",
      "Suzanne",
      "Idols and Heroes",
      "We Shall Overcome"
    ]
  },
  {
    "id": "come-from-the-shadows",
    "title": "Come from the Shadows",
    "year": 1972,
    "type": "studio",
    "tracks": [
      "Prison Trilogy (Billy Rose)",
      "Rainbow Road",
      "Love Song to a Stranger",
      "Myths",
      "In the Quiet Morning",
      "All the Weary Mothers of the Earth (People's Union #1)",
      "To Bobby",
      "Song of Bangladesh",
      "A Stranger in My Place",
      "Tumbleweed",
      "The Partisan",
      "Imagine"
    ]
  },
  {
    "id": "where-are-you-now-my-son",
    "title": "Where Are You Now, My Son?",
    "year": 1973,
    "type": "studio",
    "tracks": [
      "Only Heaven Knows",
      "Less Than the Song",
      "A Young Gypsy",
      "Mary Call",
      "Rider, Pass By",
      "Best of Friends",
      "Windrose",
      "Where Are You Now, My Son?"
    ]
  },
  {
    "id": "gracias-a-la-vida",
    "title": "Gracias a la Vida",
    "year": 1974,
    "type": "studio",
    "tracks": [
      "Gracias a la Vida",
      "Llegó Con Tres Heridas",
      "La Llorona",
      "El Preso Número Nueve",
      "Guantanamera",
      "Te Recuerdo Amanda",
      "Dida",
      "Cucurrucucú Paloma",
      "Paso Río",
      "El Rossinyol",
      "De Colores",
      "Las Madres Cansadas",
      "No Nos Moverán",
      "Esquinazo Del Guerrillero"
    ]
  },
  {
    "id": "diamonds-rust",
    "title": "Diamonds & Rust",
    "year": 1975,
    "type": "studio",
    "tracks": [
      "Diamonds & Rust",
      "Fountain of Sorrow",
      "Never Dreamed You'd Leave in Summer",
      "Children and All That Jazz",
      "Simple Twist of Fate",
      "Blue Sky",
      "Hello in There",
      "Jesse",
      "Winds of the Old Days",
      "Dida",
      "I Dream of Jeannie / Danny Boy (Medley)"
    ]
  },
  {
    "id": "from-every-stage",
    "title": "From Every Stage",
    "year": 1976,
    "type": "live",
    "tracks": [
      "Ain't Gonna Let Nobody Turn Me 'Round",
      "Blessed Are...",
      "Suzanne",
      "Love Song to a Stranger, Part Two",
      "I Shall Be Released",
      "Blowin' in the Wind",
      "Stewball",
      "Natalya",
      "The Ballad of Sacco and Vanzetti",
      "Joe Hill",
      "Love Is Just a Four-Letter Word",
      "Forever Young",
      "Diamonds & Rust",
      "Boulder to Birmingham",
      "Swing Low, Sweet Chariot",
      "Oh Happy Day",
      "Please Come to Boston",
      "Lily, Rosemary and the Jack of Hearts",
      "The Night They Drove Old Dixie Down",
      "Amazing Grace"
    ]
  },
  {
    "id": "gulf-winds",
    "title": "Gulf Winds",
    "year": 1976,
    "type": "studio",
    "tracks": [
      "Sweeter for Me",
      "Seabirds",
      "Caruso",
      "Still Waters at Night",
      "Kingdom of Childhood",
      "O Brother!",
      "Time Is Passing Us By",
      "Stephanie's Room",
      "Gulf Winds"
    ]
  },
  {
    "id": "blowin-away",
    "title": "Blowin' Away",
    "year": 1977,
    "type": "studio",
    "tracks": [
      "Sailing",
      "Many a Mile to Freedom",
      "Miracles",
      "Yellow Coat",
      "Time Rag",
      "A Heartfelt Line or Two",
      "I'm Blowin' Away",
      "Luba the Baroness",
      "Altar Boy and the Thief",
      "Cry Me a River"
    ]
  },
  {
    "id": "honest-lullaby",
    "title": "Honest Lullaby",
    "year": 1979,
    "type": "studio",
    "tracks": [
      "Let Your Love Flow",
      "No Woman No Cry",
      "Light a Light",
      "Song at the End of the Movie",
      "Before the Deluge",
      "Honest Lullaby",
      "Michael",
      "For Sasha",
      "For All We Know",
      "Free at Last"
    ]
  },
  {
    "id": "european-tour",
    "title": "European Tour",
    "year": 1980,
    "type": "live",
    "tracks": [
      "The Boxer",
      "Don't Cry For Me Argentina",
      "Gracias A La Vida (Here's To Life)",
      "The Rose",
      "Donna Donna",
      "Diamonds & Rust",
      "Jari Ya Hamouda",
      "Cambodia",
      "Soyuz Druzyei (Circle Of Friends)",
      "Here's To You",
      "Blowin' In The Wind"
    ]
  },
  {
    "id": "live-europe-83",
    "title": "Live Europe '83",
    "year": 1984,
    "type": "live",
    "tracks": [
      "Farewell Angelina",
      "Warriors of the Sun",
      "A Hard Rain's A-Gonna Fall",
      "Lady Di and I",
      "A Tous Les Enfants",
      "Prendre Un Enfant",
      "(For the) Children of the Eighties",
      "The Love Inside",
      "Me And Bobby McGee",
      "No Woman, No Cry",
      "Imagine",
      "Jaria Hamuda",
      "Here's to You",
      "Land of a Thousand Dances"
    ]
  },
  {
    "id": "recently",
    "title": "Recently",
    "year": 1987,
    "type": "studio",
    "tracks": [
      "Brothers in Arms",
      "Recently",
      "Asimbonanga",
      "The Moon Is a Harsh Mistress",
      "James & the Gang",
      "Let Us Break Bread Together/Freedom",
      "MLK",
      "Do Right Woman, Do Right Man",
      "Biko"
    ]
  },
  {
    "id": "diamonds-rust-in-the-bullring",
    "title": "Diamonds & Rust in the Bullring",
    "year": 1988,
    "type": "live",
    "tracks": [
      "Diamonds & Rust",
      "Ain't Gonna Let Nobody Turn Me Around",
      "No Woman, No Cry",
      "Famous Blue Raincoat",
      "Swing Low, Sweet Chariot",
      "Let It Be",
      "El Preso Numero Nueve",
      "Llegó Con Tres Heridas",
      "Txoria Txori",
      "Ellas Danzan Solas (Cueca Sola)",
      "Gracias a la Vida",
      "No Nos Moverán"
    ]
  },
  {
    "id": "speaking-of-dreams",
    "title": "Speaking of Dreams",
    "year": 1989,
    "type": "studio",
    "tracks": [
      "China",
      "Warriors of the Sun",
      "Carrickfergus",
      "Hand to Mouth",
      "Speaking of Dreams",
      "El Salvador",
      "Rambler Gambler/Whispering Bells",
      "Fairfax County",
      "A Mi Manera (My Way)"
    ]
  },
  {
    "id": "play-me-backwards",
    "title": "Play Me Backwards",
    "year": 1992,
    "type": "studio",
    "tracks": [
      "Play Me Backwards",
      "Amsterdam",
      "Isaac and Abraham",
      "Stones in the Road",
      "Steal Across the Border",
      "I'm with You",
      "I'm with You (Reprise)",
      "Strange Rivers",
      "Through Your Hands",
      "The Dream Song",
      "The Edge of Glory"
    ]
  },
  {
    "id": "ring-them-bells",
    "title": "Ring Them Bells",
    "year": 1995,
    "type": "live",
    "tracks": [
      "Lily of the West",
      "Sweet Sir Galahad",
      "And the Band Played Waltzing Matilda",
      "Willie Moore",
      "The Swallow Song",
      "Don't Make Promises",
      "Jesse",
      "Ring Them Bells",
      "Welcome Me",
      "Suzanne",
      "You're Aging Well",
      "Pajarillo Barranqueño",
      "Don't Think Twice, It's Alright",
      "Diamonds & Rust",
      "The Night They Drove Old Dixie Down"
    ]
  },
  {
    "id": "live-at-newport",
    "title": "Live at Newport",
    "year": 1996,
    "type": "live",
    "tracks": [
      "Farewell, Angelina",
      "Long Black Veil",
      "Wild Mountain Thyme",
      "Come All Ye Fair and Tender Maidens",
      "Lonesome Valley",
      "Hush Little Baby",
      "Te Ador/Te Manha",
      "All My Trials",
      "It's All Over Now, Baby Blue",
      "The Unquiet Grave",
      "Oh, Freedom",
      "Satisfied Mind",
      "Fennario",
      "Don't Think Twice, It's Alright",
      "Johnny Cuckoo",
      "It Ain't Me Babe",
      "With God on Our Side"
    ]
  },
  {
    "id": "gone-from-danger",
    "title": "Gone from Danger",
    "year": 1997,
    "type": "studio",
    "tracks": [
      "No Mermaid",
      "Reunion Hill",
      "Crack in the Mirror",
      "February",
      "Fishing",
      "If I Wrote You",
      "Lily",
      "Who Do You Think I Am",
      "Mercy Bound",
      "Money for Floods"
    ]
  },
  {
    "id": "dark-chords-on-a-big-guitar",
    "title": "Dark Chords on a Big Guitar",
    "year": 2003,
    "type": "studio",
    "tracks": [
      "Sleeper",
      "In My Time of Need",
      "Rosemary Moore",
      "Caleb Meyer",
      "Motherland",
      "Wings",
      "Rexroth's Daughter",
      "Elvis Presley Blues",
      "King's Highway",
      "Christmas in Washington"
    ]
  },
  {
    "id": "bowery-songs",
    "title": "Bowery Songs",
    "year": 2005,
    "type": "live",
    "tracks": [
      "Finlandia",
      "Rexroth's Daughter",
      "Deportee (Plane Wreck at Los Gatos)",
      "Joe Hill",
      "Christmas in Washington",
      "Farewell, Angelina",
      "Motherland",
      "Carrickfergus",
      "Jackaroe",
      "Seven Curses",
      "Dink's Song",
      "Silver Dagger",
      "It's All Over Now, Baby Blue",
      "Jerusalem"
    ]
  },
  {
    "id": "day-after-tomorrow",
    "title": "Day After Tomorrow",
    "year": 2008,
    "type": "studio",
    "tracks": [
      "God Is God",
      "Rose of Sharon",
      "Scarlet Tide",
      "Day After Tomorrow",
      "Henry Russell's Last Words",
      "I Am a Wanderer",
      "Mary",
      "Requiem",
      "The Lower Road",
      "Jericho Road"
    ]
  },
  {
    "id": "diamantes",
    "title": "Diamantes",
    "year": 2015,
    "type": "live",
    "tracks": [
      "God Is God",
      "It's All Over Now, Baby Blue",
      "Llego Con Tres Heridas",
      "Diamonds And Rust",
      "El Preso Numero Nueve",
      "Suzanne",
      "O'Cangaceiro",
      "Imagine",
      "Ellas Danzan Solas (Cueca Sola)",
      "Farewell, Angelina",
      "Swing Low, Sweet Chariot",
      "Ate Amanha/Te Ador",
      "The Boxer",
      "Gracias A La Vida",
      "No Nos Moveran"
    ]
  },
  {
    "id": "75th-birthday-celebration",
    "title": "75th Birthday Celebration",
    "year": 2016,
    "type": "live",
    "tracks": [
      "God Is God",
      "There But For Fortune",
      "Freight Train",
      "Blackbird",
      "She Moved Through The Fair",
      "Catch The Wind",
      "Hard Times Come Again No More",
      "Deportee (Plane Wreck At Los Gatos)",
      "Seven Curses",
      "Swing Low, Sweet Chariot",
      "Oh, Freedom / Ain't Gonna Let Nobody Turn Me Around",
      "The Water Is Wide",
      "Don't Think Twice, It's All Right",
      "House Of The Rising Sun",
      "She Never Could Resist A Winding Road",
      "Before The Deluge",
      "Diamonds & Rust",
      "Gracias A La Vida",
      "The Boxer",
      "The Night They Drove Old Dixie Down",
      "Forever Young"
    ]
  },
  {
    "id": "whistle-down-the-wind",
    "title": "Whistle Down the Wind",
    "year": 2018,
    "type": "studio",
    "tracks": [
      "Whistle Down the Wind",
      "Be of Good Heart",
      "Another World",
      "Civil War",
      "The Things That We Are Made Of",
      "The President Sang Amazing Grace",
      "Last Leaf",
      "Silver Blade",
      "The Great Correction",
      "I Wish the Wars Were All Over"
    ]
  },
  {
    "id": "live-at-woodstock",
    "title": "Live At Woodstock",
    "year": 2019,
    "type": "live",
    "tracks": [
      "Oh Happy Day",
      "The Last Thing On My Mind",
      "I Shall Be Released",
      "He's Fine, And We're Fine, Too",
      "Joe Hill",
      "We Three Together Constitute The Struggle Mountain Resistance Band",
      "Sweet Sir Galahad",
      "Hickory Wind",
      "Drug Store Truck Drivin' Man",
      "One Day At A Time",
      "Take Me Back To The Sweet Sunny South",
      "Warm And Tender Love",
      "Swing Low, Sweet Chariot",
      "I Think It's Amazing That You People Are Still Awake",
      "We Shall Overcome"
    ]
  }
];

export const DIAMONDS_ALBUM = {
  "title": "Diamonds & Rust",
  "title_zh": "钻石与铁锈",
  "artist": "Joan Baez",
  "year": 1975,
  "album_intro_zh": "1975年的《钻石与铁锈》是琼·贝兹生涯里一个温柔的转弯。越战渐渐落幕，她不再只是站在集会前线唱抗议歌的年轻歌手，而是一个走过爱情、婚姻、母职与理想幻灭的女人。她请来洛杉矶的爵士与录音室乐手，把民谣放进更宽广、更现代的编曲里；选的歌来自杰克逊·布朗、约翰·普赖恩、史蒂维·旺德、鲍勃·迪伦，也第一次如此集中地唱自己写的歌。专辑登上美国排行榜第11位并获得金唱片，同名歌更成为她最广为人知的作品。它动人的地方不在技巧，而在诚实：她回望旧爱、旧时代和老去的人，不煽情，也不躲闪。钻石是珍贵，铁锈是岁月留下的痕迹，两样她都收下了。对第一次认真听她的人来说，这张专辑像一扇门：从这里进去，你会遇见六十年代的她，也会遇见一个在岁月里慢慢学会原谅与告别的她。",
  "sources": [
    "https://en.wikipedia.org/wiki/Diamonds_%26_Rust",
    "https://www.allmusic.com/album/diamonds-rust-mw0000653371"
  ]
};

export const DIAMONDS_TRACKS: TrackDetail[] = [
  {
    "title": "Diamonds & Rust",
    "songwriters": [
      "Joan Baez"
    ],
    "theme_zh": "一通意外的电话，把歌手带回十年前与旧情人相爱的时光。她没有控诉，只承认回忆既珍贵又会腐蚀人心。",
    "interpretation_zh": "这首歌通常被认为写给鲍勃·迪伦，但歌里不提名字，反而更像写给所有人心里那段回不去的关系。六十年代的格林尼治村、旅馆房间、袖扣这些具体细节，让往事不是抽象的“曾经”，而是能摸到的东西。贝兹唱得克制而亲近，没有把旧爱神化，也没有把自己写成受害者。“钻石”与“铁锈”放在一起，是她对记忆最诚实的判语：爱过是真的，伤痕也是真的。放在专辑开头，它为整张唱片定下基调——这一次，她要唱自己的故事。",
    "key_line_en": "we both know what memories can bring",
    "key_line_zh": "我们都知道，回忆会带来什么",
    "listening_note_zh": "留意她唱到往事细节时几乎像说话的语气，副歌才慢慢把情绪推开。",
    "sources": [
      "https://en.wikipedia.org/wiki/Diamonds_%26_Rust_(song)",
      "https://americansongwriter.com/the-meaning-behind-diamonds-and-rust-by-joan-baez-and-a-phone-call-she-received-from-bob-dylan/",
      "https://www.allmusic.com/album/diamonds-rust-mw0000653371"
    ]
  },
  {
    "title": "Fountain of Sorrow",
    "songwriters": [
      "Jackson Browne"
    ],
    "theme_zh": "翻到旧情人的照片后，歌手看清了爱情里的幻象。悲伤像泉水一样涌出，却也带来一点清醒的光。",
    "interpretation_zh": "杰克逊·布朗这首歌来自《Late for the Sky》，常被认为与他和琼妮·米切尔的短暂关系有关。照片是入口：年轻时以为对方完美无缺，后来才发现，所谓完美有一半是自己投射的想象。贝兹紧接在同名歌之后唱它，像把同一段回望换了个角度——刚才还在说钻石与铁锈，这里说泉水既是悲伤也是光。她唱得明亮而不苦涩，让“看清”不等于“否定”，而是终于能带着理解继续往前走。",
    "key_line_en": "fountain of sorrow, fountain of light",
    "key_line_zh": "悲伤之泉，也是光之泉",
    "listening_note_zh": "听副歌里“悲伤”与“光”并置时，她声音里那种释然的亮度。",
    "sources": [
      "https://en.wikipedia.org/wiki/Fountain_of_Sorrow",
      "https://www.allmusic.com/album/diamonds-rust-mw0000653371"
    ]
  },
  {
    "title": "Never Dreamed You'd Leave in Summer",
    "songwriters": [
      "Stevie Wonder",
      "Syreeta Wright"
    ],
    "theme_zh": "歌者原以为分离会发生在寒冷的冬天，没想到爱人却在夏天离开。用季节的错位，写失去来得毫无预兆。",
    "interpretation_zh": "这是史蒂维·旺德与西丽塔·赖特合写的灵魂乐小品。它的痛不在于“你走了”，而在于“怎么会在这个时候走”：夏天本该是花开、温暖、一切正好的时候，告别却偏偏发生。贝兹没有模仿旺德的唱腔，而是把旋律唱得清澈、克制，像一个人站在阳光里发愣。放在这张多为回望的专辑里，它提醒我们，失去并不按季节排队，人生最难接受的往往是毫无准备的那一次。",
    "key_line_en": "never dreamed you'd leave in summer",
    "key_line_zh": "从没想过，你会在夏天离开",
    "listening_note_zh": "留意她处理高音时的轻盈，越轻，越显得那份错愕。",
    "sources": [
      "https://en.wikipedia.org/wiki/Never_Dreamed_You%27d_Leave_in_Summer",
      "https://en.wikipedia.org/wiki/Diamonds_%26_Rust"
    ]
  },
  {
    "title": "Children and All That Jazz",
    "songwriters": [
      "Joan Baez"
    ],
    "theme_zh": "一首轻快的爵士小品，写做母亲的日常与喜悦。它让专辑在回望旧爱之外，也照见她当下的生活。",
    "interpretation_zh": "贝兹自己的作品里，这首最俏皮。AllMusic称它是一首关于母职的可爱爵士歌。经历了六十年代的抗议、巡演与婚姻之后，她在七十年代成为母亲，生活重心悄悄改变。歌里没有把母爱写成伟大的宣言，而是带着摇摆的节奏，把孩子、日常和那些“爵士乐一样即兴”的琐碎唱得生机勃勃。贝兹在这张专辑里不只是迪伦的旧情人或民谣女王，也是一个正在过日子、会笑的女人，这首歌正是那一面。",
    "key_line_en": "children and all that jazz",
    "key_line_zh": "孩子们，还有那一切爵士般的热闹",
    "listening_note_zh": "听爵士钢琴与她略带笑意的咬字，这是全碟最松弛的时刻之一。",
    "sources": [
      "https://www.allmusic.com/album/diamonds-rust-mw0000653371",
      "https://en.wikipedia.org/wiki/Diamonds_%26_Rust"
    ]
  },
  {
    "title": "Simple Twist of Fate",
    "songwriters": [
      "Bob Dylan"
    ],
    "theme_zh": "一对男女在偶然中相遇、亲近，又在命运的轻轻一扭中错过。故事没有大起大落，只有回头时才懂的遗憾。",
    "interpretation_zh": "迪伦《Blood on the Tracks》里的名作，写相遇与错过如何只隔着一个小小的转折。贝兹唱它有特别的意味：她与迪伦的故事人尽皆知，她却不借歌诉苦，而是像讲别人的故事一样娓娓道来，甚至有一段带着幽默模仿迪伦的唱腔。那一点调侃很重要——它说明她已经能笑着看待那段关系。命运的“轻轻一扭”在她口中不沉重，却让人听完后忍不住想起自己错过的那些人。",
    "key_line_en": "a simple twist of fate",
    "key_line_zh": "命运轻轻一扭",
    "listening_note_zh": "留意中间一段她模仿迪伦嗓音的地方，幽默里藏着亲昵。",
    "sources": [
      "https://en.wikipedia.org/wiki/Diamonds_%26_Rust",
      "https://www.allmusic.com/album/diamonds-rust-mw0000653371"
    ]
  },
  {
    "title": "Blue Sky",
    "songwriters": [
      "Dickey Betts"
    ],
    "theme_zh": "一首明亮的感恩之歌，把所爱之人比作蓝天与晴日。没有阴影，只有珍惜当下的喜悦。",
    "interpretation_zh": "迪基·贝茨为女友桑迪·“蓝天”·瓦贝吉吉格而写，后来特意去掉性别指向，让它变成对美好一天的感谢。原曲是奥尔曼兄弟乐队的南方摇滚，贝兹把它唱得更清澈、更民谣，像推开窗看见晴空。在一张满是回望与告别的专辑里，这首歌是难得的纯粹快乐，也曾作为单曲发行。她唱的不是占有，而是感激：你在这里，日子就亮了起来。对听众来说，这是整张唱片里最适合在清晨听的一首。",
    "key_line_en": "you're my blue sky",
    "key_line_zh": "你是我的蓝天",
    "listening_note_zh": "听她声音与吉他一起往上走的感觉，像阳光一点点铺开。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blue_Sky_(song)",
      "https://en.wikipedia.org/wiki/Diamonds_%26_Rust"
    ]
  },
  {
    "title": "Hello in There",
    "songwriters": [
      "John Prine"
    ],
    "theme_zh": "一对老夫妻的孩子长大离家，朋友也渐渐不在。歌里呼吁人们向孤独的老人打声招呼，不要让他们被遗忘。",
    "interpretation_zh": "约翰·普赖恩二十二岁时写下这首歌，灵感来自他送报时遇到的养老院老人——他们会把送报的年轻人假装成来探望的亲人。歌中的老夫妻失去了儿子，日子只剩下重复与沉默。贝兹唱它时没有煽情，她的声音像一位晚辈轻轻敲门。那句“向里面打声招呼”因此不只是歌词，而是一种提醒：老去最怕的不是皱纹，而是没人再叫你的名字。这首歌让专辑的回望从个人扩散到所有人。",
    "key_line_en": "hello in there, hello",
    "key_line_zh": "里面的人，你好啊，你好",
    "listening_note_zh": "留意副歌像轻声呼唤的唱法，不要错过那份克制的温柔。",
    "sources": [
      "https://en.wikipedia.org/wiki/Hello_In_There_(song)",
      "https://americansongwriter.com/4-songs-that-explain-why-john-prine-was-your-favorite-songwriters-favorite-songwriter/"
    ]
  },
  {
    "title": "Jesse",
    "songwriters": [
      "Janis Ian"
    ],
    "theme_zh": "一个人在空房子里等爱人回家，楼梯上留着灯。她不知道对方会不会回来，只能一遍遍呼唤他的名字。",
    "interpretation_zh": "珍妮丝·伊恩十几岁开始写这首歌，最初想写等待越战老兵归来的人，后来变成更普遍的等待。床上空出的位置、留着的灯、收拾好的房间，都是孤独的具体形状。贝兹的版本被许多乐迷视为经典：她的颤音在这里不是技巧，而是忍住眼泪的声音。她唱的等待没有期限，也没有保证，正因为如此才真实。放在《Hello in There》之后，两首歌像一对姐妹篇——一个写老人的孤独，一个写爱人的孤独。",
    "key_line_en": "Jesse, I'm lonely, come home",
    "key_line_zh": "杰西，我很孤单，回家吧",
    "listening_note_zh": "听她每次呼唤“Jesse”时气息的变化，越到后面越像忍不住。",
    "sources": [
      "https://americansongwriter.com/the-heartbreaking-janis-ian-lyric-about-a-reunion-that-might-never-happen/",
      "https://www.allmusic.com/album/diamonds-rust-mw0000653371"
    ]
  },
  {
    "title": "Winds of the Old Days",
    "songwriters": [
      "Joan Baez"
    ],
    "theme_zh": "贝兹回望与迪伦及抗议年代的往事，选择原谅对方离开运动、走自己的路。旧日的风吹过，怨气也随之散去。",
    "interpretation_zh": "AllMusic说，这首歌里贝兹原谅了迪伦放弃抗议运动。六十年代她曾带着迪伦走进公众视野，也曾期待他与自己并肩站在时代前线；后来他转向个人化的创作，两人的道路分开。与同名歌写爱情不同，这首写的是理想与同伴之情的告别。她没有站在道德高处指责，而是承认风已经变了，人也各有方向。能把失望唱成原谅，需要时间，也需要胸怀，这是她作为创作者成熟的证明。",
    "key_line_en": "winds of the old days",
    "key_line_zh": "旧日子的风",
    "listening_note_zh": "留意旋律里民谣式的平静，那是放下之后才有的语气。",
    "sources": [
      "https://www.allmusic.com/album/diamonds-rust-mw0000653371",
      "https://en.wikipedia.org/wiki/Diamonds_%26_Rust"
    ]
  },
  {
    "title": "Dida",
    "songwriters": [
      "Joan Baez"
    ],
    "theme_zh": "一首几乎无词的歌，贝兹与琼妮·米切尔用声音即兴交织。没有故事，只有旋律、节奏与两位歌手的默契。",
    "interpretation_zh": "“Dida”早先出现在《Gracias a la Vida》，这一版更明快，由汤姆·斯科特与洛杉矶快车乐队伴奏，琼妮·米切尔加入即兴人声。两位以嗓音著称的女歌手不唱词，只用声音彼此回应，像两只鸟在空中盘旋。它提醒我们，贝兹的乐器首先是她的声音本身——清澈、带颤音、能飞翔。在一张情感浓重的专辑后段，这首无词歌像一次深呼吸，让听众从故事里抬起头，单纯享受声音之美。",
    "key_line_en": "dida",
    "key_line_zh": "嘀嗒（无词的吟唱）",
    "listening_note_zh": "分清两个声音如何交替领唱，米切尔的即兴像水纹一样绕着主旋律。",
    "sources": [
      "https://en.wikipedia.org/wiki/Diamonds_%26_Rust",
      "https://www.allmusic.com/album/diamonds-rust-mw0000653371"
    ]
  },
  {
    "title": "I Dream of Jeannie / Danny Boy (Medley)",
    "songwriters": [
      "Stephen Foster",
      "Frederic Weatherly"
    ],
    "theme_zh": "两首老歌连成组曲：一首梦见逝去的爱人，一首向远行的人告别并承诺等待。专辑以思念与祝福收尾。",
    "interpretation_zh": "史蒂芬·福斯特的《I Dream of Jeannie》是十九世纪美国歌曲，写梦中重逢；《Danny Boy》用爱尔兰民谣《伦敦德里小调》，弗雷德里克·韦瑟利填词，写送别与等待，常被理解为父母送儿子远行。这首组曲在唱片封底题献给贝兹的外祖母芭芭拉·布里奇。把两首老歌放在专辑最后，像她向家族、向民谣传统致意：无论时代怎么变，人总在梦见失去的人，也总在等远行的人回家。她的声音在这里回归最纯粹的民谣唱法。",
    "key_line_en": "Oh Danny boy, I love you so",
    "key_line_zh": "哦，丹尼，我是如此爱你",
    "listening_note_zh": "听两首歌衔接处情绪如何从梦境转入告别，结尾的长音尤其动人。",
    "sources": [
      "https://en.wikipedia.org/wiki/Diamonds_%26_Rust",
      "https://www.classical-music.com/articles/danny-boy-lyrics"
    ]
  }
];

export const TRIBUTE = {
  "title": "永恒与一日：献给琼·贝兹85岁生日",
  "author": "Anonymous Poet",
  "date": "2026-01-09",
  "content_zh": "是的，我深爱着你\n不像钻石与铁锈\n在现实中权衡得失\n如果过去不够清晰\n那是因为未来仍一片迷离\n我好想对你说\n对整个世界\n我多么怀念\n怀念那些美好时光\n如今，你头上覆满白雪\n你的声音\n不再如往日般闪亮\n那又如何？\n\n是的，我深爱着你\n你手中的吉他\n你曾经瀑布般的黑发 \n你灼灼的目光\n你深情的歌唱\n仿佛能让灵魂烫伤\n你轻柔地走上舞台\n像一个古老的喝彩\n你手中就那样流淌出月光\n如清泉洗涤纠缠的过往\n让所有沉重的昨天\n在风中抖落\n化作轻盈的传说\n\n那时我们多么热情\n像你那双宝石蓝的眼睛\n装得下整个世界的黎明\n是的，我深爱着你\n即便铁锈\n已经爬上了永恒的门框\n即使岁月腐蚀了琴弦\n只要你还在歌唱\n那一日，就永远自由",
  "content_en": "Eternity and a Day: For Joan Baez on Her 85th Birthday\n\nYes, I love you deeply —\nnot like diamonds and rust,\nweighing gain and loss in the real world.\nIf the past is not clear enough,\nit is because the future is still a mist.\nHow I want to tell you,\nto tell the whole world,\nhow much I miss —\nmiss those beautiful times.\nNow snow covers your head,\nand your voice\nno longer shines as it once did.\nSo what?\n\nYes, I love you deeply —\nthe guitar in your hands,\nyour hair once falling like a waterfall,\nyour burning gaze,\nyour tender singing,\nas if it could scorch the soul.\nYou walk gently onto the stage,\nlike an ancient ovation,\nand from your hands moonlight simply flows,\nlike a clear spring washing away the tangled past,\nletting every heavy yesterday\nshake loose in the wind\nand become a light legend.\n\nHow ardent we were then,\nlike your sapphire eyes,\nholding the dawn of the whole world.\nYes, I love you deeply —\neven if rust\nhas climbed onto the doorframe of eternity,\neven if the years have corroded the strings,\nas long as you are still singing,\nthat one day will be forever free."
};

export interface VerseSection { label_zh: string; meaning_zh: string; }
export interface LyricsLink { label: string; url: string; provider: string; version: string; notes: string; }
export interface TrackVerseMeaning { sections: VerseSection[]; structure_uncertainty_zh: string; lyrics_link: LyricsLink | null; }

export const DIAMONDS_VERSE_MEANING: Record<string, TrackVerseMeaning> = {
  "Diamonds & Rust": {
    "sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "满月之夜，旧情人忽然打来电话。她半开玩笑地把他的声音比作又回来纠缠的幽灵；相隔仿佛光年，她握着听筒，明知回忆一打开，自己就会再次坠落。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "她想起他蓝得像知更鸟蛋的眼睛，也想起他曾取笑她的诗写得差。十年前互赠的小礼物浮上心头，她由此点题：回忆带来的既有钻石般的珍贵，也有铁锈般的腐蚀。"
      },
      {
        "label_zh": "第三段",
        "meaning_zh": "回望他初登场时，她形容他一出现便像传奇：不修边幅的奇才、漂泊的流浪者。他曾在她怀里停留，她像圣母或贝壳中的少女一样护着他，可那停留终究只是暂时的迷失。"
      },
      {
        "label_zh": "桥段",
        "meaning_zh": "画面转到华盛顿广场旁简陋旅馆的窗前：落叶、发间的雪、两人呼出的白气交融。她说就自己而言，那一刻幸福得仿佛死在那里也无憾，这是全歌最柔软也最刺痛的定格。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "回到电话里，她反问：你说自己并不怀旧，那请换个词吧——你最擅长用词，也最擅长含糊。她承认自己深爱过，并说若这就是钻石与铁锈，她早已为此付过代价。"
      }
    ],
    "structure_uncertainty_zh": "此歌没有传统意义上反复出现的副歌，靠叙事段落推进；把华盛顿广场一段标为桥段是常见的听法，但不同资料的段落划分略有差异。",
    "lyrics_link": {
      "label": "查看完整英文歌词（Shazam）",
      "url": "https://www.shazam.com/song/1469550556/diamonds-and-rust",
      "provider": "Shazam (Apple)",
      "version": "Joan Baez",
      "notes": "页面标题为 Diamonds And Rust - Joan Baez: Song Lyrics，含完整英文歌词，无需登录即可阅读（抓取验证）。"
    }
  },
  "Fountain of Sorrow": {
    "sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "歌者在抽屉里翻旧照片，被一张旧情人的照片留住。照片里对方回头大笑，像个孩子，可眼底有一丝藏不住的悲伤；正是这份不完美，比摆拍更显出她真实的性情。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "往事如今显得遥远而渺小，她意识到当年自己看见的有一半是想象。看穿爱情幻象最危险：曾经完美的恋人忽然显得可笑，人便逃去寻找下一个完美的陌生人，孤独却如泉涌。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "副歌把孤独比作一口泉：既是“fountain of sorrow”，也是光的源泉。她理解对方曾听过自己逃亡的空洞脚步、曾躲藏，如今安好；能再看见对方的笑脸，她真心觉得好。"
      },
      {
        "label_zh": "第三段",
        "meaning_zh": "她说实现梦想也许不难，难的是让心动长久；未来可以改变，人却总想改写过去。她自认在爱情的伤痛学校里比对方落后一两年，孤独仍会不时涌起，提醒她别太得意忘形。"
      },
      {
        "label_zh": "副歌再现",
        "meaning_zh": "副歌再次响起，意思也更清楚：悲伤不是要把人淹没，而是照亮人。她没有怨恨，只带着理解祝福对方，也承认自己的功课还没做完，只能继续在泉边学习。"
      }
    ],
    "structure_uncertainty_zh": "贝兹的版本比杰克逊·布朗原版短，段落合并方式为编辑性划分；副歌位置明确，主歌内部的切分在不同资料中不完全一致。",
    "lyrics_link": {
      "label": "查看完整英文歌词（Shazam）",
      "url": "https://www.shazam.com/song/1469550666/fountain-of-sorrow",
      "provider": "Shazam (Apple)",
      "version": "Joan Baez",
      "notes": "琼·贝兹版，1975-04-01，含完整英文歌词。"
    }
  },
  "Never Dreamed You'd Leave in Summer": {
    "sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "她从没想过对方会在夏天离开。她原以为对方出门后还会回家，寒冷会随夏天散去；结果安静的夜晚只剩下她一个人，温暖的季节反而衬得孤单更明显。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "对方曾许诺春天会有温暖的爱，可正是从那时起，对方的态度开始变冷。季节本该回暖，感情却在降温，这种错位让她措手不及，只能反复念着那句没想到。"
      },
      {
        "label_zh": "第三段",
        "meaning_zh": "对方又说自己会是秋天里的生气、会为她指路。诺言一个接一个落空，夏天还没过去，爱已经走远；她发现自己不是在等一个季节，而是在面对彻底的失去。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "全歌最后只剩一句追问：“Why didn't you stay?”——你为什么没有留下来？没有解释，也没有和解，问题悬在空中，正是这首短歌最让人难受的地方。"
      }
    ],
    "structure_uncertainty_zh": "此歌很短，没有独立副歌，标题句在每段中反复出现作为钩子；三段加结尾追问的划分较明确。",
    "lyrics_link": {
      "label": "查看完整英文歌词（Shazam）",
      "url": "https://www.shazam.com/en-gb/song/1469550675/never-dreamed-youd-leave-in-summer",
      "provider": "Shazam (Apple)",
      "version": "Joan Baez",
      "notes": "页面注明为 Diamonds & Rust 专辑曲目，词曲署名 Stevie Wonder, Syreeta，含完整英文歌词。en-gb 为界面区域，歌词为英文。"
    }
  },
  "Children and All That Jazz": {
    "sections": [
      {
        "label_zh": "开头",
        "meaning_zh": "开头像点名一样念出一长串孩子的名字，热闹得像一屋子小朋友在嬉闹。有人浑身湿透要洗澡，有人讨厌昵称，母亲在笑闹中招呼大家，爵士节奏把日常的忙乱变成了游戏。"
      },
      {
        "label_zh": "中段",
        "meaning_zh": "镜头转到她自己的儿子加布里埃尔。她形容他是生命之光、比新叶还嫩、爱她爱得像整个世界那么大；可转眼她又催他上床，因为已经快九点，她自己也累坏了。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "一天很难，玩的时间总不够，还有小伙伴生病。她让孩子坐在身边，讲一个有蛇和吓人情节的故事；孩子追问天空有多远，她困得快睡着，笑着承认孩子比她聪明，道了晚安。"
      }
    ],
    "structure_uncertainty_zh": "此歌结构松散、近乎即兴小品，没有清晰的副歌；这里按场景分为开头、中段、结尾，孩子名字的完整名单未逐一列出，以免变成歌词复述。",
    "lyrics_link": {
      "label": "查看完整英文歌词（Shazam）",
      "url": "https://www.shazam.com/cs-cz/song/1425151620/children-and-all-that-jazz",
      "provider": "Shazam (Apple)",
      "version": "Joan Baez",
      "notes": "琼·贝兹版，页面注明属 Diamonds & Rust，词曲署名 Joan Baez，含完整英文歌词。cs-cz 仅为界面语言（捷克语），歌词本身为英文；后续可留意是否有 zh-cn 界面版本可替换。"
    }
  },
  "Simple Twist of Fate": {
    "sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "傍晚的公园里，一男一女坐在一起，天色渐暗。她看他一眼，他浑身像被火花击中，却同时感到孤单，后悔没有径直走开、躲开命运那轻轻一扭。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "两人沿旧运河走，叙述者忽然以“我”的口吻说自己记得很清楚，暗示这其实是亲身经历。他们走进霓虹闪烁的陌生旅馆，夜的热气像货运列车一样撞上他。"
      },
      {
        "label_zh": "第三段",
        "meaning_zh": "远处有萨克斯声，她走过游乐场，晨光透过破旧的遮帘照进他醒来的房间。她往门口盲人的杯子里投一枚硬币，便把那一夜和命运的转折抛在了脑后。"
      },
      {
        "label_zh": "第四段",
        "meaning_zh": "他醒来，房间空空荡荡，她已不见。他嘴上说不在乎，推开窗，却感到一种无法理解的空虚涌上来——那正是命运轻轻一扭留下的后劲。"
      },
      {
        "label_zh": "第五段",
        "meaning_zh": "他听着时钟滴答，带着一只会说话的鹦鹉在码头一带找她，那里是水手上岸的地方。他盼她再把他认出来，不知还要等多久，才能等到命运再扭一次。"
      },
      {
        "label_zh": "第六段",
        "meaning_zh": "最后叙述者完全现身：有人说感受太深是罪，他却仍相信她是自己的另一半，只是弄丢了戒指。她生于春天，他却生得太晚，只能把一切归咎于命运。"
      }
    ],
    "structure_uncertainty_zh": "原曲为六段结构、每段以命运的转折收束，这一点有资料支持；贝兹版本段落顺序相同，中间有一段带幽默地模仿迪伦唱腔。",
    "lyrics_link": {
      "label": "查看完整英文歌词（Shazam）",
      "url": "https://www.shazam.com/en-us/song/1425151622/simple-twist-of-fate",
      "provider": "Shazam (Apple)",
      "version": "Joan Baez",
      "notes": "琼·贝兹版完整英文歌词。未找到 Dylan 官方站的直接歌词页，故用琼版 Shazam 页，与本站演唱版本一致。"
    }
  },
  "Blue Sky": {
    "sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "歌者沿河散步，河水像摇篮曲一样流淌，不操心要流向哪里。她请蓝鸟别飞走，自己只是走在路上，清晨的阳光已经告诉她一切需要知道的答案。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "副歌直接告白：你就是我的蓝天、我的晴天。对方把爱转向她时，她高兴得像飘起来，于是她一遍遍请求，请把你的爱转向我这边吧，不要走开。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "画面转到星期天早晨，教堂钟声处处响起。她说自己要去卡罗来纳，不久就会到达；那是南方故乡的方向，整段像在晴空下赶路，心里满是期待。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "副歌的告白再次出现并收尾。这首歌原是迪基·贝茨写给女友的，她的姓氏意为晴空；他特意去掉性别指向，让它变成对美好一天与所爱之人的感恩。"
      }
    ],
    "structure_uncertainty_zh": "主歌—副歌—主歌—副歌的基本结构明确；原版有较长的吉他独奏段落，贝兹版本的器乐段落长度与原版不同，这里只说明演唱部分。",
    "lyrics_link": {
      "label": "查看完整英文歌词（Shazam · 原唱版）",
      "url": "https://www.shazam.com/song/1469585646/blue-sky",
      "provider": "Shazam (Apple)",
      "version": "The Allman Brothers Band（原唱版）",
      "notes": "未找到可信的琼·贝兹版直接歌词页（Genius/Musixmatch/Apple 均无琼版直达页，搜索到的琼版多为来历不明的歌词站，已弃用）。改链原唱 The Allman Brothers Band 1972 年版 Shazam 歌词页，词曲 Dickey Betts，歌词文本与琼版基本一致；本站标注时应注明为原唱版歌词页。"
    }
  },
  "Hello in There": {
    "sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "老夫妻曾在城里有间公寓，孩子们长大后各奔东西：有的住在远方，有的在路上漂泊，小儿子死在朝鲜战争里。他说至今不懂那是为什么，如今也不再重要了。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "副歌用自然作对比：老树越长越结实，老河越流越汹涌，老人却只是越来越孤单，等着有人对他们说一声“hello in there”——里面的人，你好啊。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "老两口如今很少说话，妻子隔着纱门发呆，新闻一遍遍重复，像两人共同做过的被遗忘的梦。他想给工厂的老同事打电话，却怕对方问起近况，只能答没什么可做的。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "副歌重复后，歌者转向听众：如果哪天在街上看见空洞而苍老的眼睛，请不要假装不在乎地走过，停下来打声招呼吧。问候本身，就是对孤独最简单的抵抗。"
      }
    ],
    "structure_uncertainty_zh": "两段主歌加副歌重复、最后一段呼吁的结构明确；副歌在第二段后会再出现，这里在结尾中一并说明，未单独重复列出。",
    "lyrics_link": {
      "label": "查看完整英文歌词（Shazam）",
      "url": "https://www.shazam.com/song/1469550920/hello-in-there",
      "provider": "Shazam (Apple)",
      "version": "Joan Baez",
      "notes": "琼·贝兹版完整英文歌词，1975-04-01。"
    }
  },
  "Jesse": {
    "sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "她呼唤杰西回家：两人睡过的床上空出一块，正在变冷；炉火边曾经依偎的地方，如今只剩他的面孔悬在她心上。缺席不是抽象的，而是能摸到的寒意。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "副歌里她说自己在楼梯上留着灯，声称并不害怕，只是在等他；可下一句便露了底：杰西，我很孤单，回家吧。留灯是希望，也是她不肯放弃的仪式。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "地板和木板还记得他的脚步，她也记得。照片在褪色、蒙上灰调，时间正在抹去痕迹，可她中午仍在餐桌上为他摆好一个位置，像他随时会推门进来。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "床罩保持着他离开时的样子，蓝绿的色彩刚洗过、新得像从前。她想象重逢后两人熄掉楼梯的灯、梳好头发、安心睡去，最后仍回到那句孤单的呼唤。"
      }
    ],
    "structure_uncertainty_zh": "主歌与副歌交替、结尾副歌略有变化的结构较明确；杰西为何离开歌中始终不说，最初构思与等待越战老兵有关，后来被作者放宽为普遍的等待。",
    "lyrics_link": {
      "label": "查看完整英文歌词（Shazam）",
      "url": "https://www.shazam.com/zh-cn/song/1469551197/jesse",
      "provider": "Shazam (Apple)",
      "version": "Joan Baez",
      "notes": "琼·贝兹版完整英文歌词，界面为简体中文，对中国歌迷最友好。注意专辑曲名拼写为 Jesse（个别站点误作 Jessie）。"
    }
  },
  "Winds of the Old Days": {
    "sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "她以第三人称写自己：一位女士漂泊异乡，唱着大小议题，十年一晃而过，她在报上读到那位“王子”重返舞台。朋友把她从危险的幻想边拉回，回忆却像罐子里的糖果滚落出来。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "副歌说：带我去海港吧，夏天的葡萄垂在枝头，我的历史的幽灵会跟着我，旧日子的风会吹过我的头发。海港是告别与启程之地，风则把整个六十年代吹了回来。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "一点火星就足以想起那些雄辩的歌，它们曾让众人举着旗帜游行。她劝记者别再追问：那位蓝眼睛的儿子不愿被神化，六十年代已经结束，就放他自由吧。"
      },
      {
        "label_zh": "第三段",
        "meaning_zh": "她反省自己为何像秋天的法官一样审判他，多年的自以为是难以撼动。做歌手还是救世主本该由他选择；偶像最好是石头做的，救世主住在家里只会添乱，英雄常无人歌颂。"
      },
      {
        "label_zh": "第四段",
        "meaning_zh": "于是她转为感谢：谢谢你写了最好的歌，谢谢你纠正了一些错误。你像一份野性的礼物，乘着任性的车，却曾下车为我们歌唱。失望至此变成了真诚的致谢。"
      },
      {
        "label_zh": "结尾副歌",
        "meaning_zh": "最后副歌换了对象：你也去海港吧，酸葡萄大多已从枝头消失，“Ghosts of Johanna”会去看你，旧日子的风会吹过你的头发。这是向迪伦名作的致意，也是放手。"
      }
    ],
    "structure_uncertainty_zh": "主歌与副歌交替、结尾副歌改词的结构可由歌词版式确认；副歌在第二段后重复出现，这里未单独列出。“王子”“蓝眼睛的儿子”指迪伦是评论界的普遍解读。",
    "lyrics_link": {
      "label": "查看完整英文歌词（Shazam）",
      "url": "https://www.shazam.com/song/1469551214/winds-of-the-old-days",
      "provider": "Shazam (Apple)",
      "version": "Joan Baez",
      "notes": "琼·贝兹版完整英文歌词。"
    }
  },
  "Dida": {
    "sections": [
      {
        "label_zh": "开头",
        "meaning_zh": "这首歌几乎没有歌词，开头由贝兹用“dida”一类的音节唱出轻快的主题旋律，爵士乐队在下面推动节奏。听众不需要懂词，跟着旋律的起伏走就可以。"
      },
      {
        "label_zh": "中段",
        "meaning_zh": "中段琼妮·米切尔加入即兴人声，两个声音交替领唱、彼此应答，像两只鸟在空中盘旋追逐。这里的“内容”是音色与默契本身：清澈的颤音对上灵动的转音。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "结尾主题旋律回来，两个声音在欢快的节奏里收束。它在专辑后段像一次深呼吸，让人从前面的故事与告别中抬起头，单纯享受人声作为乐器的美。"
      }
    ],
    "structure_uncertainty_zh": "无词即兴没有主歌副歌之分，开头、中段、结尾是按听感作的编辑性划分；米切尔参与即兴人声、由汤姆·斯科特与洛杉矶快车乐队伴奏有资料支持。",
    "lyrics_link": {
      "label": "无词哼唱 · 聆听链接（Apple Music）",
      "url": "https://music.apple.com/us/album/diamonds-rust/1469550332",
      "provider": "Apple Music（专辑页兜底）",
      "version": "Joan Baez feat. Joni Mitchell",
      "notes": "本曲基本无词：全曲为 di-da/la-la 式哼唱与人声即兴，1975 年黑胶内页亦未印歌词，因此不存在有意义的完整歌词页；搜索中出现的所谓歌词多为误配其他歌曲，已弃用。本站应直接说明无词哼唱，并以 Apple Music 专辑页作为聆听/曲目兜底链接，而非歌词链接。"
    }
  }
};

export const DIAMONDS_MEDLEY_FULL = {
  "background_zh": "专辑以这首组曲收尾：前半是斯蒂芬·福斯特1854年的《浅棕色头发的珍妮》，写梦中故人如夏日轻烟般浮现又消散；后半是弗雷德里克·韦瑟利1913年配传统曲调《伦敦德里小调》的《丹尼男孩》，写送别、守候与墓前的重逢。唱片封面注明，此曲献给琼·贝兹的祖母芭芭拉·布里奇。两首老歌一为思念永别的爱人，一为目送亲人远行，合在一起，像把一生的告别轻轻唱完。",
  "verse_selection_note_zh": "说明：以下译的是两首原作的标准公版全文——福斯特《浅棕色头发的珍妮》三节、韦瑟利《丹尼男孩》两节。贝兹组曲全长约4分13秒，很可能有所删节；本次查阅的可靠来源（专辑曲目与封面献词）未列明她实际唱了哪几节、以何种顺序衔接，因此不声称这就是贝兹录音的逐节顺序。正式上线前，建议对照录音听辨实际选段，再据此裁剪或标注。",
  "spelling_note_zh": "拼写说明：贝兹专辑曲名作“I Dream of Jeannie”（双 n），福斯特原作标题与歌词作“Jeanie”（单 n）；英文原文保留原作拼写。",
  "sections": [
    {
      "heading_zh": "梦见珍妮（浅棕色头发的珍妮）· 第一节",
      "lines": [
        {
          "en": "I dream of Jeanie with the light brown hair,",
          "zh": "我梦见浅棕色头发的珍妮，"
        },
        {
          "en": "Borne, like a vapor, on the summer air;",
          "zh": "她如一缕轻烟，被夏日的空气托起；"
        },
        {
          "en": "I see her tripping where the bright streams play,",
          "zh": "我看见她在明亮溪流嬉戏之处轻盈走过，"
        },
        {
          "en": "Happy as the daisies that dance on her way.",
          "zh": "快乐得像她路上起舞的雏菊。"
        },
        {
          "en": "Many were the wild notes her merry voice would pour.",
          "zh": "她欢快的歌声曾倾泻出多少奔放的音符，"
        },
        {
          "en": "Many were the blithe birds that warbled them o'er:",
          "zh": "又有多少快活的鸟儿把它们婉转重唱："
        },
        {
          "en": "Oh! I dream of Jeanie with the light brown hair,",
          "zh": "啊！我梦见浅棕色头发的珍妮，"
        },
        {
          "en": "Floating, like a vapor, on the soft summer air.",
          "zh": "她如一缕轻烟，漂浮在柔和的夏日空气里。"
        }
      ]
    },
    {
      "heading_zh": "梦见珍妮 · 第二节",
      "lines": [
        {
          "en": "I long for Jeanie with the daydawn smile,",
          "zh": "我思念带着黎明般微笑的珍妮，"
        },
        {
          "en": "Radiant in gladness, warm with winning guile;",
          "zh": "她喜悦中光彩照人，温柔里带着动人的机敏；"
        },
        {
          "en": "I hear her melodies, like joys gone by,",
          "zh": "我听见她的旋律，如逝去的欢乐，"
        },
        {
          "en": "Sighing round my heart o'er the fond hopes that die: —",
          "zh": "在我的心头叹息，为那些死去的深情希望：——"
        },
        {
          "en": "Sighing like the night wind and sobbing like the rain, —",
          "zh": "如夜风般叹息，如雨声般呜咽，——"
        },
        {
          "en": "Wailing for the lost one that comes not again:",
          "zh": "为那再也不会回来的人哀哭："
        },
        {
          "en": "Oh! I long for Jeanie, and my heart bows low,",
          "zh": "啊！我思念珍妮，我的心低垂下来，"
        },
        {
          "en": "Never more to find her where the bright waters flow.",
          "zh": "再也无法在明亮流水边找到她。"
        }
      ]
    },
    {
      "heading_zh": "梦见珍妮 · 第三节",
      "lines": [
        {
          "en": "I sigh for Jeanie, but her light form strayed",
          "zh": "我为珍妮叹息，可她轻盈的身影已远去，"
        },
        {
          "en": "Far from the fond hearts round her native glade;",
          "zh": "远离她故乡林间空地旁那些深爱她的心；"
        },
        {
          "en": "Her smiles have vanished and her sweet songs flown,",
          "zh": "她的微笑已经消失，她甜美的歌声已经飞散，"
        },
        {
          "en": "Flitting like the dreams that have cheered us and gone.",
          "zh": "如曾带给我们欢愉、如今已逝的梦一般掠过。"
        },
        {
          "en": "Now the nodding wild flowers may wither on the shore",
          "zh": "如今，岸边点头的野花或许会枯萎，"
        },
        {
          "en": "While her gentle fingers will cull them no more:",
          "zh": "而她温柔的手指再也不会采摘它们："
        },
        {
          "en": "Oh! I sigh for Jeanie with the light brown hair,",
          "zh": "啊！我为浅棕色头发的珍妮叹息，"
        },
        {
          "en": "Floating, like a vapor, on the soft summer air.",
          "zh": "她如一缕轻烟，漂浮在柔和的夏日空气里。"
        }
      ]
    },
    {
      "heading_zh": "丹尼男孩 · 第一节",
      "lines": [
        {
          "en": "Oh, Danny Boy, the pipes, the pipes are calling",
          "zh": "啊，丹尼男孩，风笛，风笛正在召唤，"
        },
        {
          "en": "From glen to glen, and down the mountain side,",
          "zh": "从一道幽谷到另一道幽谷，沿着山坡向下，"
        },
        {
          "en": "The summer's gone, and all the roses falling,",
          "zh": "夏天已经过去，所有的玫瑰都在凋落，"
        },
        {
          "en": "It's you, it's you must go and I must bide.",
          "zh": "是你，是你必须离去，而我必须留下守候。"
        },
        {
          "en": "But come ye back when summer's in the meadow,",
          "zh": "但当夏天回到草甸时，请你回来，"
        },
        {
          "en": "Or when the valley's hushed and white with snow,",
          "zh": "或当山谷寂静、被雪染白时回来，"
        },
        {
          "en": "It's I'll be here in sunshine or in shadow,",
          "zh": "无论阳光灿烂还是阴影笼罩，我都会在这里，"
        },
        {
          "en": "Oh, Danny Boy, oh Danny Boy, I love you so!",
          "zh": "啊，丹尼男孩，啊，丹尼男孩，我是这样爱你！"
        }
      ]
    },
    {
      "heading_zh": "丹尼男孩 · 第二节",
      "lines": [
        {
          "en": "But when ye come, and all the flowers are dying,",
          "zh": "但当你回来时，若所有的花都在凋零，"
        },
        {
          "en": "If I am dead, as dead I well may be,",
          "zh": "若我已经死去——我很可能已经死去——"
        },
        {
          "en": "Ye'll come and find the place where I am lying,",
          "zh": "你会来找到我长眠的地方，"
        },
        {
          "en": "And kneel and say an Ave there for me;",
          "zh": "跪在那里，为我念一遍《圣母经》；"
        },
        {
          "en": "And I shall hear, though soft you tread above me,",
          "zh": "我会听见，哪怕你在我上方走得那样轻，"
        },
        {
          "en": "And all my grave will warmer, sweeter be,",
          "zh": "我的整个坟墓都会变得更温暖、更甜美，"
        },
        {
          "en": "For you will bend and tell me that you love me,",
          "zh": "因为你会俯下身，告诉我你爱我，"
        },
        {
          "en": "And I shall sleep in peace until you come to me!",
          "zh": "而我将安然长眠，直到你来到我身边！"
        }
      ]
    }
  ],
  "sources": [
    {
      "title": "Jeanie with the Light Brown Hair — Original Text (Foster's Melodies, No. 26, 1854), Representative Poetry Online, University of Toronto Libraries",
      "url": "https://rpo.library.utoronto.ca/content/jeanie-light-brown-hair",
      "used_for": "Standard public-domain text of all three verses of Stephen Foster's 1854 song; source line cites the 1854 Firth, Pond & Co. publication."
    },
    {
      "title": "Danny Boy — Wikisource (1913, Frederick/Frederic Weatherly)",
      "url": "https://en.wikisource.org/wiki/Danny_Boy",
      "used_for": "Standard public-domain text of both verses of the 1913 Danny Boy."
    },
    {
      "title": "Diamonds & Rust — Wikipedia (album track listing and cover dedication note)",
      "url": "https://en.wikipedia.org/wiki/Diamonds_%26_Rust",
      "used_for": "Verifies closing medley title/order on the 1975 album (Side two, track 6, 4:13), credits Stephen Foster (arranged by Joan Baez) / Frederic Weatherly, and notes: 'Dedicated to my Grandmother, Barbara Bridge'."
    },
    {
      "title": "Jeanie with the Light Brown Hair — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Jeanie_with_the_Light_Brown_Hair",
      "used_for": "Cross-check: parlor song by Stephen Foster (1826–1864), published by Firth, Pond & Co. in 1854; lyrics cross-checked against the Toronto text (minor punctuation/spelling variants only)."
    },
    {
      "title": "Danny Boy — Wikipedia",
      "url": "https://en.wikipedia.org/wiki/Danny_Boy",
      "used_for": "Cross-check: lyrics written by Frederic Weatherly in 1910, set to the traditional Irish melody 'Londonderry Air' in 1913, published 1913 by Boosey & Company; 1913 lyrics cross-checked against Wikisource."
    }
  ]
};
