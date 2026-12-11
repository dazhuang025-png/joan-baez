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
export interface LyricsLink { label: string; url: string; provider: string; version: string; notes: string; language?: string; }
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

// Early studio albums batch 1 (1960/1961/1964): 39 tracks; batch 2 (1965/1966/1967): 40 tracks; batch 3 (1968/1969/1970): 37 tracks; batch 4 (1971/1972): 34 tracks; batch 5 (1973/1974): 22 tracks; batch 6 (1976/1977): 19 tracks; batch 7 (1979/1987): 19 tracks; batch 8 (1989/1992): 20 tracks; batch 9 (1997/2003): 20 tracks; batch 10 (2008/2018): 20 tracks; live batch 1962-1964: 39 tracks; live batch 1969-1976 (In Italy/From Every Stage): 35 tracks.
// Category A = public-domain underlying work, full Chinese translation from PD text.
// Categories B/C/D = verse-by-verse Chinese meaning + verified external original-lyrics link.
export interface FullTranslationLine { original: string; zh: string; }
export interface FullTranslationSection { heading_zh: string; lines: FullTranslationLine[]; }
export interface EarlyTrackContent {
  album: string; album_year: number; title: string; category: string;
  songwriters: string[]; language: string;
  theme_zh: string; interpretation_zh: string;
  key_line_original: string; key_line_zh: string;
  listening_note_zh: string; sources: string[];
  verse_sections: VerseSection[] | null;
  full_translation: { background_zh: string; verse_selection_note_zh: string; source_url: string; sections: FullTranslationSection[] } | null;
  lyrics_link: LyricsLink | null;
}
export const EARLY_ALBUM_INTROS: Record<string, string> = {
  "joan-baez": "1960 年的首张个人专辑。十九岁的琼抱着吉他，唱的几乎全是流传已久的传统民谣：银匕首、东弗吉尼亚、升起的太阳之屋……这些歌大多已进入公有领域，本站为它们提供完整的中文翻译，让你边听边看懂每一句。",
  "joan-baez-vol-2": "1961 年的第二张专辑，依然以传统民谣为主：芭芭拉·艾伦、樱桃树颂歌、铁路男孩，还有一首法语的《爱情的喜悦》。公有领域的歌在这里有完整中文翻译；两首版权状态待核实的歌，先用逐段大意加原文链接。",
  "joan-baez-5": "1964 年的《Joan Baez/5》是转折点：她开始唱同时代人的歌——Phil Ochs、Bob Dylan、Johnny Cash，也唱纪念伯明翰教堂爆炸案的《Birmingham Sunday》。受保护的歌本站提供逐段中文大意和原文链接；三首传统民谣则有完整中文翻译。",
  "farewell-angelina": "《Farewell, Angelina》是琼·贝兹1965年10月由 Vanguard 发行的录音室专辑，原版共11首。它是她从纯传统民谣走向当代创作的重要转折：首次加入布鲁斯·兰霍恩的电吉他，全碟收录四首鲍勃·迪伦的歌，其中两首当时迪伦自己的版本尚未正式发行；同时还有伍迪·格思里、皮特·西格、多诺万的作品，法语香颂与德语反战歌，以及两首传统歌曲。封面照片由理查德·阿韦登拍摄。专辑在美国 Billboard 榜单最高达第10位。本站处理方式：A类公有领域歌曲提供完整中文翻译；B/C/D类提供中文解读、逐段大意、关键句与经验证的原文外链，不刊载完整受保护歌词。",
  "noel": "《Noël》（1966）是琼·贝兹的第六张录音室专辑、第一张圣诞专辑，由Peter Schickele编曲指挥，首次离开吉他民谣的编制，以羽管键琴、鲁特琴、竖笛与弦乐营造巴洛克式的肃穆氛围。原版LP共17首，其中5首是短小的器乐间奏（《Good King Wenceslas》《Bring a Torch, Jeanette, Isabella》《Angels We Have Heard on High》《Deck the Halls》《Adeste Fidelis》），贝兹并未演唱，本站仍附上这些颂歌的公有领域文本中文译文供对照。她避开轻快商业的圣诞歌，选的多是传统颂歌：从将临期的呼唤、伯利恒婴孩的屠杀，到玛利亚寻找受难的儿子，降生与十字架始终同框。《Ave Maria》与《Cantique de Noël》以德语演唱，《Mary's Wandering》亦为德语，《The Carol of the Birds》献给大提琴家Pablo Casals。版权处理：14首A类（公有领域）给完整中文翻译并注明所据文本与版本差异——其中《The Carol of the Birds》与《Cantique de Noël》她所唱的译词译者未核实，故改据加泰罗尼亚语、法语原词译；2首C类与1首D类只给逐节大意、关键句与外链，不刊载完整原文。",
  "joan": "《Joan》是琼·贝兹1967年8月发行的第七张录音室专辑，由Peter Schickele编曲指挥。她走出早期一人一吉他的民谣格式，以管弦乐重新诠释当时的流行与摇滚歌曲：Donovan、披头士、Paul Simon、Tim Hardin、Jacques Brel与坡的诗并置，另有她与Nina Dusheck合作的两首歌，以及向亡故妹夫Richard Fariña致意的《Children of Darkness》。反战是全碟的暗线，从《La Colombe》到收尾的《Saigon Bride》；传统民谣《The Greenwood Side》则提醒听众，她的根仍在古老的叙事歌里。"
,
  "any-day-now": "《Any Day Now》是琼·贝兹1968年12月由Vanguard发行的双张LP，16首歌全部出自鲍勃·迪伦，1968年9月在纳什维尔Columbia录音室与当地一流乐手录制，次年获金唱片并登上《Billboard》流行专辑榜第30位。贝兹曾是迪伦的恋人与最早的引路人之一，此时两人已分开，她却以整张专辑向他致意。发行时有六首尚未出现在迪伦自己的正式唱片上，其中包括“地下室录音带”时期的作品；与Richard Manuel合写的《Tears of Rage》也在其中。《Love Is Just a Four-Letter Word》更是迪伦从未正式发行、也未公开演唱过，几乎只靠贝兹流传下来。",
  "david-s-album": "《David's Album》是琼·贝兹第十张录音室专辑，1968年9月在纳什维尔哥伦比亚录音室与迪伦歌曲集《Any Day Now》同批录制，1969年5月发行，美国公告牌专辑榜最高第36位、加拿大第33位。专辑是送给丈夫大卫·哈里斯的礼物：这位喜爱乡村音乐的反战活动者因拒绝入伍被判三年联邦监禁，1969年7月入狱，实际服刑约二十个月，封面素描正是贝兹亲手画的他。Pete Drake的踏板钢吉他、Johnny Gimble等纳什维尔乐手把圣歌、乡村经典与新作织在一起；表面是情歌与归乡歌，底下全是离别、囚禁与重聚的盼望。",
  "one-day-at-a-time": "《One Day at a Time》（一次过一天）是琼·贝兹1970年1月由 Vanguard 发行的第十一张录音室专辑，1969年10月在田纳西州芒特朱丽叶的 Bradley's Barn 录制，延续前一年《David's Album》的纳什维尔乡村探索。此时丈夫大卫·哈里斯因拒绝征兵入狱，专辑的选曲与气氛都笼罩在等待与坚持之中；它也是贝兹首次在专辑中收录自己创作的歌——写给妹妹米米的《Sweet Sir Galahad》与写给哈里斯的《A Song for David》。滚石乐队、威利·纳尔逊、史蒂夫·扬与老左翼歌曲并置，杰弗里·舒特勒夫在三首歌中与她合唱。专辑在美国 Billboard 200 最高第80位、加拿大第35位。",
  "blessed-are": "《Blessed Are...》是琼·贝兹1971年由Vanguard发行的双张专辑，也是她与这家合作了十一年的唱片公司的最后一张录音室专辑，次年她转投A&M。专辑在纳什维尔Quadrafonic录音室录制，制作人Norbert Putnam，乡村气息浓厚；原版另附一张7英寸赠片，收西语歌《Maria Dolores》与伍迪·格思里的《Plane Wreck at Los Gatos (Deportee)》。她自己的创作占了近半，其余是The Band、滚石、披头士、克里斯·克里斯托弗森与米基·纽伯里等人的歌。翻唱The Band的《The Night They Drove Old Dixie Down》打到美国流行榜第3位，是她最大的单曲成功；专辑登上Billboard 200第11位并获金唱片。本站对这22首歌提供中文解读、逐段大意、关键句与经验证的原文外链，不刊载完整受保护歌词。",
  "come-from-the-shadows": "《Come from the Shadows》（走出阴影）是琼·贝兹1972年在A&M发行的首张专辑，离开合作十余年的Vanguard后，她尝试稍偏商业的方向，政治色彩却依旧鲜明。专辑由贝兹本人制作、Norbert Putnam联合制作，在纳什维尔Quadrafonic录音室与当地一流乐手录制；封面是一对老年夫妇在反战抗议中被捕、手牵手比出和平手势。标题取自《The Partisan》英文版结尾“我们将走出阴影”。她自己的歌写囚徒、写陌生人、写给迪伦的《To Bobby》，也唱妹妹米米为贾尼斯·乔普林写的《In the Quiet Morning》、列侬的《Imagine》与孟加拉国的苦难。专辑在美国Billboard最高第48位、加拿大第41位。本站对这12首歌提供中文解读、逐段大意、关键句与经验证的原文外链，不刊载完整受保护歌词。",
  "where-are-you-now-my-son": "《Where Are You Now, My Son?》是琼·贝兹1973年由A&M发行的专辑，制作人署名为贝兹、Norbert Putnam与Henry Lewy，Billboard 200最高第138位。1972年12月她随和平代表团赴河内给美国战俘送圣诞邮件与礼物，恰逢美军对河内、海防的“圣诞轰炸”，她在酒店防空洞里用便携录音机录下警报、爆炸与人声。回国后她于1973年1月在纳什维尔录制第一面的七首歌：多首自创曲、妹妹米米·法里尼亚的两首，以及霍伊特·埃克斯顿的《Less Than the Song》；第二面整面是约21分42秒的标题曲，把演唱、朗诵与河内实地录音剪接成一份见证。她在封套上写道，印度支那的战争尚未结束，反对暴力的战争才刚刚开始。",
  "gracias-a-la-vida": "《Gracias a la Vida》（副题“琼·贝兹用西班牙语歌唱”）是贝兹1974年由A&M发行的专辑，几乎全以西班牙语演唱，只有一首加泰罗尼亚语的《El Rossinyol》和一首无词的《Dida》。1973年9月智利政变推翻阿连德、歌手维克托·哈拉遇害之后，她说这张唱片是“给在皮诺切特统治下受苦的智利人的一则希望讯息”；唱片同时献给生于墨西哥普埃布拉的父亲，感谢他给了她拉丁姓氏与对生活的乐观。曲目横跨智利、墨西哥、古巴与西班牙：帕拉与哈拉的歌、墨西哥传统与ranchera、古巴的《Guantanamera》、埃尔南德斯的诗。它在美国反响平平、未见重要榜单名次，在拉丁美洲却广受欢迎；西班牙佛朗哥末期的首版中，两首抗议歌曲曾被审查删去。",
  "gulf-winds": "《Gulf Winds》是琼·贝兹1976年11月由A&M发行的专辑，制作人David Kershenbaum，Billboard 200最高第62位。它是她为A&M录制的最后一张新歌专辑，也是她全部作品中唯一一张没有翻唱、九首歌全由自己创作的专辑。她在自传中说，多数歌曲写于随鲍勃·迪伦的Rolling Thunder Revue巡演期间；封套内页里她把创作比作夜里醒来写歌、散步时哼出旋律、在旧金山酒吧记下“无意识的溪流”。因此这张碟既有迪伦的影子——《O Brother!》直接回应他的《Oh, Sister》——也有很私人的部分：为萨拉·迪伦写的《Still Waters at Night》、近八分钟的《Kingdom of Childhood》，以及收尾十分半钟、只用一把木吉他自弹自唱的标题曲，回忆童年、父母与墨西哥血脉。其余曲目是1970年代中期的流行摇滚乐队伴奏。商业上它远不及前一年金唱片《Diamonds & Rust》（第11位），乐评也多认为歌曲不如前作整齐；但作为贝兹唯一的全原创专辑，它是理解她作为词曲作者最完整的一张唱片。",
  "blowin-away": "《Blowin' Away》是琼·贝兹1977年6月发行的专辑，也是她离开A&M、转投CBS新成立的Portrait厂牌后的第一张唱片，制作人是大卫·克尔申鲍姆，Billboard 200最高第54位。前作《Gulf Winds》全是自创曲，这一张回到自创与翻唱各半：五首自己的歌，加上罗德·斯图尔特唱红的《Sailing》、Traffic的《Many a Mile to Freedom》、史蒂夫·古德曼的《Yellow Coat》、埃里克·卡兹的标题来源曲与标准曲《Cry Me a River》。制作是她当时最光滑主流的一次，乐评褒贬不一；她在自传里自嘲这是“一张好专辑配一幅糟糕封面”——封面上的她戴着飞行头盔、穿着银色飞行服。专辑的焦虑感本身成了主题：《Time Rag》直接唱销量下滑与媒体采访，而《Luba the Baroness》《Altar Boy and the Thief》则显示她写人物的功力正值巅峰。",
  "honest-lullaby": "《Honest Lullaby》是琼·贝兹1979年7月由CBS旗下Portrait发行的专辑，制作人是马斯尔肖尔斯键盘手巴里·贝克特，Billboard 200最高第113位。它是她在Portrait的最后一张专辑，此后她在美国多年没有新专辑，直到1987年的《Recently》；她在自传中猜测被CBS放弃与同总裁的政治分歧有关。继《Blowin' Away》之后，这张碟延续主流流行制作，却装着她最私人的自创歌：写给儿子加布里埃尔的标题曲、回望初恋与民谣生涯的《Michael》、在德国想起大屠杀的《For Sasha》。翻唱横跨贝拉米兄弟、马利、珍妮丝·伊恩、杰克逊·布朗与1934年爵士标准曲，收尾是悼念马丁·路德·金的福音短歌。专辑献给前一年去世的乐评人沃瑟曼，封面出自卡什。未发现格莱美提名记录。",
  "recently": "《Recently》是琼·贝兹1987年7月由Gold Castle发行的专辑，制作人Alan Abrahams，在好莱坞Capitol录制。它是她自1979年《Honest Lullaby》以来、八年间第一张在美国发行的新歌专辑；其间她有只在美国以外发行的作品。九首歌里两首为贝兹原创，其余翻唱Dire Straits、Johnny Clegg、Jimmy Webb、U2、Peter Gabriel等后辈——这些人的政治意识不少受她早期唱片影响。专辑核心是反种族隔离：为狱中曼德拉而唱的《Asimbonanga》获格莱美最佳当代民谣录音提名，收尾《Biko》悼念史蒂夫·比科，中间还有给马丁·路德·金的摇篮曲《MLK》与福音灵歌串联。专辑未登上主要排行榜，但乐评称赞她嗓音更深沉、带摇滚粗粝感。"
,
  "speaking-of-dreams": "《Speaking of Dreams》是 Joan Baez 1989 年 11 月由 Gold Castle 发行、Alan Abrahams 制作的录音室专辑，是 Gold Castle 时期的收官之作。全碟在政治与个人之间摆荡：开场《China》为天安门广场学生而写，专辑亦题献给他们；《El Salvador》与 Jackson Browne 合唱声援中美洲，《Rambler Gambler/Whispering Bells》由 Paul Simon 制作合唱，收尾与 Gipsy Kings 以西班牙语欢唱《A Mi Manera》。标题曲写巴黎的年轻恋人，显示她开始把音乐置于多年行动主义之前。九首歌均按受保护处理，本站只给中文大意与外链。",
  "play-me-backwards": "1992年10月，琼·贝兹在Virgin唱片推出《Play Me Backwards》，这是她时隔二十年重返纳什维尔录音的作品，由Wally Wilson与Kenny Greenberg共同制作，并获格莱美最佳当代民谣录音提名。八十年代她更多投身人道工作，这张专辑因此被视为一次温暖的回归：声音比年轻时更深沉，编曲带民谣流行与乡村色彩。她一面与制作人合写直面童年创伤、信仰与父女之情的歌，一面挑选Janis Ian、Mary Chapin Carpenter、John Hiatt等新一代词作者的作品，唱给儿子，也唱给走过半生的人。整张专辑不喊口号，而是在回望中寻找和解与继续前行的力气。",
  "gone-from-danger": "《Gone from Danger》是琼·贝兹1997年9月23日由Guardian唱片发行的录音室专辑，在纳什维尔录制，Wally Wilson与Kenny Greenberg制作。五十六岁的琼坦言已写不出歌，索性回归诠释者本行，选唱年轻一代作者的作品：Richard Shindell三首、Dar Williams与Sinéad Lohan各两首，另有Betty Elders与Mark Addison各一首，唯一有她署名的是《Lily》。她还带Shindell与Williams巡演提携后辈。专辑未登上主要排行榜，却被BBC乐评称为她九十年代最好的录音室专辑；2009年再版附赠1997年现场碟，原作者同台助阵。十首歌证明她的选歌眼光与歌声一样未老。",
  "dark-chords-on-a-big-guitar": "《Dark Chords on a Big Guitar》是琼·贝兹相隔六年的录音室专辑，2003年9月9日由Koch唱片发行，Mark Spector制作。六十二岁的贝兹没有回望黄金年代，而是整张翻唱比她年轻一代的另类乡村与Americana作者，如布朗、亚当斯、韦尔奇、默钱特、里特、亨利与厄尔。专辑名取自布朗《Rexroth's Daughter》中的一句歌词，整张唱片也献给纪录片导演迈克尔·摩尔。电吉他的阴郁氛围与她沉稳的嗓音相遇，歌曲多写失去与对国家的失望——在“9·11”之后、伊拉克战争爆发之年听来，别有重量。专辑曾登美国独立专辑榜第39位、英国独立专辑榜第29位，乐评普遍肯定她选歌的眼光与日渐深沉的诠释。",
  "day-after-tomorrow": "《Day After Tomorrow》是琼·贝兹2008年9月9日发行的录音室专辑，欧洲由Proper、北美由Razor & Tie发行，2007年12月至2008年3月在纳什维尔录制，Steve Earle制作并贡献三首歌，其中两首专为她而写。这是她五年来的首张录音室专辑，六十七岁的她选唱Tom Waits、Elvis Costello、Patty Griffin、Eliza Gilkyson、Diana Jones与Thea Gilmore等当代作者，主题围绕信仰、战争、死亡与归家。专辑登上Billboard 200第128名，是她二十九年来首张上榜专辑，并获格莱美最佳当代民谣专辑提名。AllMusic称Earle的目标是按六十年代经典的传统做一张现代的琼·贝兹专辑。",
  "whistle-down-the-wind": "《Whistle Down the Wind》是琼·贝兹2018年3月2日发行的最后一张录音室专辑，美国由Bobolink/Razor & Tie发行，英国等地由Proper发行；距上一张《Day After Tomorrow》近十年。Joe Henry在洛杉矶用十天录制并制作，十首全是翻唱：Waits与Brennan、Josh Ritter、Anohni、Mary Chapin Carpenter、Zoe Mulford、Eliza Gilkyson与Tim Eriksen。Fare Thee Well告别巡演2018至2019年，此后她退出巡演；她说嗓音越来越难控制，猜想这也是最后一张专辑，希望它与首专构成书挡。专辑登Billboard相关榜第18与第4，为1975年以来最佳，并获第61届格莱美最佳民谣专辑提名。告别而不煽情，是这张唱片的底色。",
  "joan-baez-in-concert": "《Joan Baez in Concert》录于1962年美国巡演途中，同年9月由 Vanguard 发行，后来再版时称作《Joan Baez in Concert, Part 1》，曾登上 Billboard 专辑榜第10名并获金唱片。彼时贝兹刚过二十岁，一人一吉他站在舞台中央：英格兰古老叙事歌、非裔灵歌、福音歌、巴西情歌与同代作者的新作并置一堂。她唱安妮·布雷登的离别歌，后来经她传到吉米·佩奇与罗伯特·普兰特耳中；她唱马尔维娜·雷诺兹反核试验的《What Have They Done to the Rain》，温柔得像摇篮曲，控诉却入骨。现场版的魅力在于克制——没有乐队，只有清亮的高音与指弹吉他，长篇叙事歌因此像围炉讲述。中文读者可借本站的译文与大意，听懂她在唱什么，也听懂1962年的美国青年为何为这把声音屏息。",
  "joan-baez-in-concert-part-2": "《Joan Baez in Concert, Part 2》是琼·贝兹1963年11月由 Vanguard 发行的现场专辑，录于1963年4至5月的美国巡演，登上 Billboard 专辑榜第7位。这是她第一张收录鲍勃·迪伦歌曲的专辑——《Don't Think Twice It's Alright》与《With God on Our Side》，后者据她说还是她学会的第一首迪伦歌；封套内页还印了迪伦的一首无题诗。其中《We Shall Overcome》1963年5月录于亚拉巴马州伯明翰的迈尔斯学院，正是民权示威者遭大规模逮捕的那一天。本站采用立体声版曲目：单声道版删去了《With God on Our Side》，改收《Railroad Bill》与《Rambler Gambler》；《Manhã de Carnaval》与《Te Ador》在本站按原专辑计作一轨。全碟只有贝兹一人一琴，从英美传统叙事歌、民权颂歌、反战歌唱到巴西巴萨诺瓦与那不勒斯情歌，正是一个二十二岁歌手把传统民谣推向当代现场的记录。",
  "joan-baez-in-san-francisco": "先说清楚：这不是现场专辑，也不是琼·贝兹正式发行的作品。1958年6月，十七岁、刚高中毕业的贝兹在旧金山的Coast Recorders录音室录了一盘小样（demo），只有她一人弹唱，目的是争取唱片合约，但当时无人问津。几年后她已成名，Fantasy唱片公司未经许可把这盘小样发行成《Joan Baez in San Francisco》；贝兹起诉要求禁制发行，唱片随后被撤回。发行年份各来源不一：维基百科条目正文称1963年发行、曾登上Billboard专辑榜第45位，其信息框却写1964年5月，本站按1964年归档；加州上诉法院1972年的判决书则记载，相关方在1964年4至5月间租下这盘1958年的录音带并生产销售了四万多张，明知无权如此。AllMusic的传记又把未经授权的发行放在1963年之内，年份之争至今未有定论。后来这些录音以“最早录音”的面貌重见天日：Apple Music上有《Joan Baez in San Francisco, 1958 (Her Earliest Recordings)》，Bear Family的商店也售卖收录这十二首歌的《The First Lady of Folk 1958-61》套装。听这张专辑，听的不是舞台上的贝兹，而是成名前的少女在录音室里把自己会唱的歌一首首唱给不存在的听众：贝拉方特的卡利普索、黑人灵歌与劳工歌、节奏布鲁斯、矿工歌、墨西哥民歌与古老的谜语歌——她日后六十年的曲目版图，雏形已在这里。",
  "joan-baez-in-italy": "《Joan Baez in Italy》录于1967年5月29日米兰利里科剧院，收尾的意大利语歌则录于同年6月2日的维也纳；唱片先于1967年在意大利发行，后来又有1969、1972年的版本，本站按1969年归档。一人一琴的舞台上，她唱迪伦、唱披头士的《Yesterday》、唱民权颂歌与灵歌，最后用意大利语唱一个爱披头士与滚石、却被征召去越南的男孩——1967年的欧洲听众，听到的正是民谣与反战浪潮相遇的声音。封面有几处误印：《Farewel Angelina》《Saigon Bridge》《God's On Our Side》《Dona Dona》，本站保留原题并在各曲注明正名。处理方式：公有领域歌曲给完整中文翻译，受保护歌曲给逐段中文大意、关键句与经验证的原文外链，意大利语歌链接意大利语原文。",
  "from-every-stage": "《From Every Stage》是琼·贝兹1976年1月由A&M发行的双张现场专辑，录于1975年7月25日至8月10日的美国巡演，登上Billboard 200第34位。上半部是她一人一琴的独唱，下半部加入电声乐队，Larry Carlton、James Jamerson、Jim Gordon等乐手在列。曲目像一次生涯回顾：民权自由歌开场，科恩、迪伦五首、她自己的《Blessed Are...》与刚发行的《Diamonds & Rust》并置，收尾是灵歌与《Amazing Grace》；其中《Blowin' in the Wind》现场版后来被收入电影《阿甘正传》原声，《Natalya》献给俄国诗人、异见者纳塔利娅·戈尔巴涅夫斯卡娅。处理方式：公有领域歌曲给完整中文翻译，受保护歌曲给逐段中文大意、关键句与经验证的原文外链。",
};
export const EARLY_TRACK_CONTENT: Record<string, EarlyTrackContent> = {
  "joan-baez::Silver Dagger": {
    "album": "Joan Baez",
    "album_year": 1960,
    "title": "Silver Dagger",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "少女拒绝求爱者，因为母亲以自身被辜负的经历警告她男人不可信，她宁愿终身独眠。",
    "interpretation_zh": "这首美国民谣与《Drowsy Sleeper》《Katy Dear》等夜访求爱歌同源，版本众多；琼·贝兹1960年唱的是其中一个片段，而非父母阻婚、双双殉情的完整长篇。歌中母亲手握银匕首睡在女儿身边，匕首既是威胁，也是上一代伤痛的象征：父亲被写成拴着五英里长链、每环都挂着被他辜负的少女之心的英俊魔鬼。少女的拒绝因此不只是冷淡，而是把母亲的经验内化成自我保护。十九岁的贝兹以清澈高音唱出这份决绝，让警告听来既像摇篮曲，又像判词。",
    "key_line_original": "All men are false, says my mother",
    "key_line_zh": "母亲说，男人全都不可信。",
    "listening_note_zh": "留意开头的低声警告与最后一节的平静决断，情绪不是爆发，而是关门。",
    "sources": [
      "https://www.contemplator.com/america/sdagger.html",
      "https://en.wikipedia.org/wiki/Silver_Dagger_(song)",
      "https://concord.com/news/craft-recordings-to-re-issue-joan-baezs-historic-debut-album-on-october-12th/"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统美国民谣，源头可能在英国，与夜访、父母反对、银匕首等母题相连；早期美国刊本可追溯到19世纪中叶。贝兹版为完整叙事民谣的片段。",
      "verse_selection_note_zh": "以下按传统文本中与贝兹演唱对应的四节翻译；其他版本还有求婚、殉情等情节，节次与措辞不一，不声称与录音逐字完全一致。",
      "source_url": "https://www.contemplator.com/america/sdagger.html",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Don't sing love songs, you'll wake my mother",
              "zh": "别唱情歌，你会吵醒我母亲，"
            },
            {
              "original": "She's sleeping here right by my side",
              "zh": "她就睡在我身旁；"
            },
            {
              "original": "And in her right hand a silver dagger,",
              "zh": "她右手握着一把银匕首，"
            },
            {
              "original": "She says that I can't be your bride.",
              "zh": "她说，我不能做你的新娘。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "All men are false, says my mother,",
              "zh": "母亲说，男人全都不可信，"
            },
            {
              "original": "They'll tell you wicked, lovin' lies.",
              "zh": "他们会用甜言蜜语骗你；"
            },
            {
              "original": "The very next evening, they'll court another,",
              "zh": "转眼到了第二天晚上，他们又去追求别人，"
            },
            {
              "original": "Leave you alone to pine and sigh.",
              "zh": "留你独自憔悴叹息。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "My daddy is a handsome devil",
              "zh": "我父亲是个英俊的魔鬼，"
            },
            {
              "original": "He's got a chain five miles long,",
              "zh": "他有一条五英里长的链子，"
            },
            {
              "original": "And on every link a heart does dangle",
              "zh": "每一个链环上都悬着一颗心，"
            },
            {
              "original": "Of another maid he's loved and wronged.",
              "zh": "那是又一个被他爱过又辜负的姑娘。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "Go court another tender maiden,",
              "zh": "去追求另一个温柔的姑娘吧，"
            },
            {
              "original": "And hope that she will be your wife,",
              "zh": "盼她能成为你的妻子；"
            },
            {
              "original": "For I've been warned, and I've decided",
              "zh": "因为我已得到警告，也已下定决心，"
            },
            {
              "original": "To sleep alone all of my life.",
              "zh": "这一生都独自安眠。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez::East Virginia": {
    "album": "Joan Baez",
    "album_year": 1960,
    "title": "East Virginia",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "男子远离故乡遇见不知姓名的姑娘，相思成疾，宁愿躲进无光的幽谷，也不愿看她属于别人。",
    "interpretation_zh": "这首阿巴拉契亚传统歌与《East Virginia Blues》《Old Virginny》《Dark Hollow》《Greenback Dollar》彼此交织，浮动歌词在不同歌手间来回迁移。贝兹所唱的谱系接近里奇家族的《Old Virginny》：没有绿钞与怀表链的拒绝，也没有回故乡的收束，重点全在单相思的身体感受——夜里梦见、白天不得安息、胸口疼痛，最后甚至想象自己躺在棺材里，请她坐在身旁想想她做了什么。姑娘始终无名，更像一个幻影；贝兹拖长的旋律把哀怨唱成了近乎圣歌的凝望。",
    "key_line_original": "I'd rather be in some dark holler",
    "key_line_zh": "我宁愿待在幽暗的山谷里。",
    "listening_note_zh": "听她如何把每一节末尾拉长，像在山谷里喊话而无人应答。",
    "sources": [
      "https://sarahmcquaid.bandcamp.com/track/east-virginia",
      "http://www.bluegrassmessengers.com/111111111111111111111111111111111111111111111new-page.aspx",
      "https://concord.com/news/craft-recordings-to-re-issue-joan-baezs-historic-debut-album-on-october-12th/"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "阿巴拉契亚传统歌，最早刊本包括1913年Richard Burnett歌本中的相关文本与Cecil Sharp采集的《In Old Virginny》；与多首传统歌共享浮动歌词。",
      "verse_selection_note_zh": "以下采用与贝兹谱系接近的传统五节文本翻译；其他版本另有绿钞、船夫、回东弗吉尼亚等节，顺序与措辞不一，不声称与录音逐字完全一致。",
      "source_url": "https://sarahmcquaid.bandcamp.com/track/east-virginia",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "I was born in East Virginia",
              "zh": "我生在东弗吉尼亚，"
            },
            {
              "original": "North Carolina I did roam",
              "zh": "曾在北卡罗来纳漂泊；"
            },
            {
              "original": "There I met a fair pretty maiden",
              "zh": "在那里我遇见一位美丽的姑娘，"
            },
            {
              "original": "Her name and age I do not know.",
              "zh": "却不知道她的名字和年纪。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Her hair it was of a brightsome color",
              "zh": "她的头发颜色明亮，"
            },
            {
              "original": "And her lips were a ruby red",
              "zh": "她的嘴唇如红宝石般鲜红；"
            },
            {
              "original": "On her breast she wore white lilies",
              "zh": "她胸前佩戴着白百合，"
            },
            {
              "original": "There I longed to lay my head.",
              "zh": "我多想把头枕在那里。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "I'd rather be in some dark holler",
              "zh": "我宁愿待在某个幽暗的山谷，"
            },
            {
              "original": "Where the sun refused to shine",
              "zh": "那里连太阳也不肯照耀，"
            },
            {
              "original": "Than to see you another man's darling",
              "zh": "也不愿看见你成为别人的心上人，"
            },
            {
              "original": "And to know you'd never be mine.",
              "zh": "知道你永远不会属于我。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "For in the night I'm dreaming 'bout you",
              "zh": "因为夜里我梦见你，"
            },
            {
              "original": "And in the day I can take no rest",
              "zh": "白天也无法安歇；"
            },
            {
              "original": "Just the thought of you my darling",
              "zh": "只要一想到你，我的爱人，"
            },
            {
              "original": "Sends aching pains right through my breast.",
              "zh": "胸口便一阵阵疼痛。"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "And when I'm dead and in my coffin",
              "zh": "当我死去、躺进棺材，"
            },
            {
              "original": "With my feet turned to the sun",
              "zh": "双脚朝着太阳，"
            },
            {
              "original": "Come and sit beside me darling",
              "zh": "请来坐在我身旁，我的爱人，"
            },
            {
              "original": "Come and think on the way you done.",
              "zh": "想想你对我做过的一切。"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "For in my heart you are my darling",
              "zh": "因为在我心里，你是我的爱人，"
            },
            {
              "original": "And at my gate you're welcome in",
              "zh": "我的大门随时欢迎你进来；"
            },
            {
              "original": "At my door I'll meet you my darling",
              "zh": "我会在门口迎接你，我的爱人，"
            },
            {
              "original": "If your love I could only win.",
              "zh": "只要我能赢得你的爱。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez::Fare Thee Well (Ten Thousand Miles)": {
    "album": "Joan Baez",
    "album_year": 1960,
    "title": "Fare Thee Well (Ten Thousand Miles)",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "离别者许诺纵然远行一万英里也必归来、永不变心，用乌鸦变白、白昼变夜等不可能之事作誓。",
    "interpretation_zh": "这首告别歌的早期刊本可追溯到1710年前后的《The True Lover's Farewell》，与彭斯《一朵红红的玫瑰》共享海枯石烂式的誓言意象。贝兹版的四节层层推进：先说必须离去却必返回，再说一万英里之遥使哭声无人听见，接着以黑乌鸦变白、日转夜来赌咒，最后以河流不干、岩石不化收束。它的动人之处在于誓言越说越绝对，听者却越能感到分离的无力——能保证的只有心，不能保证的是路。贝兹在每节末尾的重复像回声，把告别拖得更长。",
    "key_line_original": "If I go ten thousand miles",
    "key_line_zh": "哪怕我远行一万英里。",
    "listening_note_zh": "注意每节末尾重复句的回声感，像离别时一再回头。",
    "sources": [
      "https://en.wikipedia.org/wiki/Fare_Thee_Well_(song)",
      "https://jonimitchell.com/music/song.cfm?id=647",
      "https://concord.com/news/craft-recordings-to-re-issue-joan-baezs-historic-debut-album-on-october-12th/"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统告别歌，早期版本题为《The True Lover's Farewell》，见于1710年前后的民谣集；别名《Ten Thousand Miles》，版本众多。",
      "verse_selection_note_zh": "以下按与贝兹演唱对应的传统四节翻译（含节末重复的合并处理）；其他版本另有斑鸠、谁为你系鞋等节，不声称节次与录音完全一致。",
      "source_url": "https://en.wikipedia.org/wiki/Fare_Thee_Well_(song)",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Oh fare thee well, I must be gone",
              "zh": "啊，珍重吧，我必须离去，"
            },
            {
              "original": "And leave you for a while",
              "zh": "暂时离开你；"
            },
            {
              "original": "Wherever I go, I will return",
              "zh": "无论我去到哪里，我都会回来，"
            },
            {
              "original": "If I go ten thousand miles.",
              "zh": "哪怕我远行一万英里。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Oh ten thousand miles, it is so far",
              "zh": "啊，一万英里，实在太远，"
            },
            {
              "original": "To leave me here alone",
              "zh": "把我独自留在这里；"
            },
            {
              "original": "Well I may lie, lament and cry",
              "zh": "我也许会躺着悲叹哭泣，"
            },
            {
              "original": "And you'll not hear my moan.",
              "zh": "而你听不见我的呻吟。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Oh the crow that is so black, my love",
              "zh": "啊，那只乌鸦如此漆黑，我的爱，"
            },
            {
              "original": "Will change his color white",
              "zh": "它会变成白色，"
            },
            {
              "original": "If ever I should prove false to thee",
              "zh": "如果我竟然对你变心，"
            },
            {
              "original": "The day will turn to night.",
              "zh": "白昼也会变成黑夜。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "Oh the rivers never will run dry",
              "zh": "啊，河流永远不会干涸，"
            },
            {
              "original": "Nor the rocks melt with the sun",
              "zh": "岩石也不会被太阳熔化；"
            },
            {
              "original": "I'll never prove false to the boy I love",
              "zh": "我永远不会对我所爱的男子变心，"
            },
            {
              "original": "Till all these things be done.",
              "zh": "直到这一切不可能之事都发生。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez::House of the Rising Sun": {
    "album": "Joan Baez",
    "album_year": 1960,
    "title": "House of the Rising Sun",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "叙述者警告妹妹远离新奥尔良那座毁了许多穷姑娘的“旭日之屋”，自己却仍要回去耗尽余生。",
    "interpretation_zh": "这首歌源头不详，在美国南方口传已久；1937年Alan Lomax在肯塔基录下十六岁矿工女儿Georgia Turner的演唱，女性叙述的版本由此广为流传。贝兹1960年的演唱早于动物乐队1964年的电声版，她保留了女性视角：母亲是裁缝，心上人是酒鬼或赌徒，屋子究竟是赌场还是妓院，歌里并不明说。最刺痛的是结尾的自相矛盾——她劝妹妹避开，自己却一脚在站台、一脚在火车上，要回去戴上镣铐。警告与沉沦同在一个人身上，使它不只是道德训诫，而是成瘾与命运的自白。",
    "key_line_original": "It's been the ruin of many a poor girl",
    "key_line_zh": "它毁了许多可怜的姑娘。",
    "listening_note_zh": "对比她劝妹妹时的清醒与结尾回去时的无力，同一嗓音两种命运。",
    "sources": [
      "https://www.cpdl.org/wiki/index.php?title=The_House_of_the_Rising_Sun_(Traditional)&oldid=859610",
      "https://h2g2.com/edited_entry/A12460772",
      "https://concord.com/news/craft-recordings-to-re-issue-joan-baezs-historic-debut-album-on-october-12th/"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "美国传统民歌，源头不详；1930年代的采集文本多为女性叙述，后来的著名版本有改成男性叙述者者。现代编曲与录音另有权利，此处只译传统文本。",
      "verse_selection_note_zh": "以下按传统女性叙述文本翻译；各版本在酒鬼/赌徒、节次顺序上有差异，不声称与贝兹录音逐节完全一致。",
      "source_url": "https://www.cpdl.org/wiki/index.php?title=The_House_of_the_Rising_Sun_(Traditional)&oldid=859610",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "There is a house in New Orleans",
              "zh": "新奥尔良有一座房子，"
            },
            {
              "original": "They call the Rising Sun.",
              "zh": "人们叫它“旭日之屋”；"
            },
            {
              "original": "It's been the ruin of many a poor girl,",
              "zh": "它毁了许多可怜的姑娘，"
            },
            {
              "original": "And me, O God, was one.",
              "zh": "天哪，我就是其中之一。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "If I had listened what Mamma said,",
              "zh": "要是我当初听了妈妈的话，"
            },
            {
              "original": "I had been at home today.",
              "zh": "今天我还会待在家里；"
            },
            {
              "original": "But being a young and foolish poor girl,",
              "zh": "可我年轻又愚蠢，是个可怜的姑娘，"
            },
            {
              "original": "A gambler lead me astray.",
              "zh": "被一个赌徒引上了歧路。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "My mother is a tailor;",
              "zh": "我母亲是个裁缝，"
            },
            {
              "original": "She sews those new blue jeans.",
              "zh": "她缝制那些新蓝牛仔裤；"
            },
            {
              "original": "My sweetheart, he's a drunkard,",
              "zh": "我的心上人是个酒鬼，"
            },
            {
              "original": "Lord, lives down in New Orleans.",
              "zh": "主啊，他就住在新奥尔良。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "The only thing a drunkard needs",
              "zh": "酒鬼唯一需要的，"
            },
            {
              "original": "Is a suitcase and a trunk",
              "zh": "是一只手提箱和一只大箱子；"
            },
            {
              "original": "And the only time he's satisfied",
              "zh": "他唯一满足的时候，"
            },
            {
              "original": "Is when he's on a drunk.",
              "zh": "是他喝醉的时候。"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "He fills his glasses to the brim,",
              "zh": "他把酒杯斟得满满的，"
            },
            {
              "original": "He passes them around",
              "zh": "一杯杯传给众人；"
            },
            {
              "original": "And the only pleasure he gets out of life",
              "zh": "他生活中唯一的乐趣，"
            },
            {
              "original": "Is bumming from town to town.",
              "zh": "就是从一个镇子流浪到另一个镇子。"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "Go tell my baby sister",
              "zh": "去告诉我的小妹妹，"
            },
            {
              "original": "Never do like I have done",
              "zh": "永远不要像我这样，"
            },
            {
              "original": "To shun that house in New Orleans",
              "zh": "要避开新奥尔良那座房子，"
            },
            {
              "original": "They call the Rising Sun.",
              "zh": "那座叫“旭日之屋”的房子。"
            }
          ]
        },
        {
          "heading_zh": "第七节",
          "lines": [
            {
              "original": "It's one foot on the platform",
              "zh": "我一只脚踏在站台上，"
            },
            {
              "original": "And the other one on the train.",
              "zh": "另一只脚踏上了火车；"
            },
            {
              "original": "I'm going back to New Orleans",
              "zh": "我要回到新奥尔良，"
            },
            {
              "original": "To wear that ball and chain.",
              "zh": "去戴上那副镣铐。"
            }
          ]
        },
        {
          "heading_zh": "第八节",
          "lines": [
            {
              "original": "I'm going back to New Orleans,",
              "zh": "我要回到新奥尔良，"
            },
            {
              "original": "My race is almost run.",
              "zh": "我的人生之路已近终点；"
            },
            {
              "original": "I'm going back to spend my life",
              "zh": "我要回去耗尽余生，"
            },
            {
              "original": "Beneath that Rising Sun.",
              "zh": "在那轮“旭日”之下。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez::All My Trials": {
    "album": "Joan Baez",
    "album_year": 1960,
    "title": "All My Trials",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "临终的母亲安慰孩子不要哭，因为她命中注定要死，而她一生的磨难很快就会结束。",
    "interpretation_zh": "这首歌常被归为灵歌，别名《Bahamian Lullaby》；其起源并不清楚，1956年Bob Gibson的商业录音之前，民间歌谣索引中少有记载。《Joan Baez Songbook》称它源于美国南方福音歌、流传到巴哈马成了摇篮曲又传回美国，但这一说法缺乏确证，只能作为一种流传说法。歌词把死亡写得异常平静：宗教若能用钱买，富人长生、穷人早死；乐园里有生命之树；约旦河水寒冷刺骨却温暖灵魂。贝兹唱得像摇篮曲而非哀歌，正因如此，抗议年代的听众从中听见了“苦难终将结束”的许诺。",
    "key_line_original": "All my trials, Lord, soon be over",
    "key_line_zh": "主啊，我的磨难很快就会结束。",
    "listening_note_zh": "听副歌每次回来时力量的变化，像安慰孩子也安慰自己。",
    "sources": [
      "https://www.ibiblio.org/jimmy/folkden-wp/?p=6997",
      "https://en.wikipedia.org/wiki/All_My_Trials",
      "https://concord.com/news/craft-recordings-to-re-issue-joan-baezs-historic-debut-album-on-october-12th/"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统灵歌/摇篮曲，起源不确；有巴哈马流传之说，但早期文献记载不足。现代编曲另有权利，此处只译传统歌词。",
      "verse_selection_note_zh": "以下按流传较广的传统文本翻译并合并重复副歌；各版本另有约旦河、小书等节，节次不一，不声称与贝兹录音完全一致。",
      "source_url": "https://www.ibiblio.org/jimmy/folkden-wp/?p=6997",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Hush little baby don't you cry",
              "zh": "安静些，小宝贝，别哭，"
            },
            {
              "original": "You know your mama's bound to die",
              "zh": "你知道妈妈注定要死去；"
            },
            {
              "original": "All my trials Lord",
              "zh": "主啊，我所有的磨难，"
            },
            {
              "original": "Will soon be over",
              "zh": "很快就会结束。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "If religion was a thing that money could buy",
              "zh": "如果宗教是能用钱买到的东西，"
            },
            {
              "original": "The rich would live and the poor would die",
              "zh": "富人就会长生，穷人就会死去；"
            },
            {
              "original": "All my trials Lord",
              "zh": "主啊，我所有的磨难，"
            },
            {
              "original": "Soon be over",
              "zh": "很快就会结束。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Too late my brothers",
              "zh": "太迟了，我的弟兄们，"
            },
            {
              "original": "Too late, but never mind",
              "zh": "太迟了，但不要紧；"
            },
            {
              "original": "All my trials Lord",
              "zh": "主啊，我所有的磨难，"
            },
            {
              "original": "Soon be over",
              "zh": "很快就会结束。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "There is a tree in Paradise",
              "zh": "乐园里有一棵树，"
            },
            {
              "original": "The Pilgrims call it the tree of life",
              "zh": "朝圣者称它为生命之树；"
            },
            {
              "original": "All my trials Lord",
              "zh": "主啊，我所有的磨难，"
            },
            {
              "original": "Soon be over",
              "zh": "很快就会结束。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez::Wildwood Flower": {
    "album": "Joan Baez",
    "album_year": 1960,
    "title": "Wildwood Flower",
    "category": "A",
    "songwriters": [
      "Joseph Philbrick Webster",
      "Maud Irving"
    ],
    "language": "en",
    "theme_zh": "被负心人抛弃的女子强颜欢笑、发誓不再想他，只等看他悔恨当初赢得又冷落了这朵脆弱的野花。",
    "interpretation_zh": "此歌原题《I'll Twine 'Mid the Ringlets》，1860年出版，曲作者Joseph Philbrick Webster，词署名Maud Irving——这一署名可能是诗人J. William Van Namee的笔名，尚无定论。卡特家族1928年的录音使它成为乡村音乐经典，口传中歌词被听错、改写出许多版本，贝兹唱的也带有这种民间变体。此处译的是1860年原版五节：从编花入发、强颜欢笑，到他许诺相爱却另有所爱，最后醒悟偶像不过是泥塑。越是说要笑得欢畅，越显得心在破碎。",
    "key_line_original": "The frail wildwood flower",
    "key_line_zh": "那朵脆弱的野木之花。",
    "listening_note_zh": "留意欢快旋律与哀伤歌词的反差，这正是原版的苦味所在。",
    "sources": [
      "https://en.wikipedia.org/wiki/Wildwood_Flower",
      "https://nativeground.com/wildwood-flower/",
      "https://concord.com/news/craft-recordings-to-re-issue-joan-baezs-historic-debut-album-on-october-12th/"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "1860年出版的客厅歌曲，原题《I'll Twine 'Mid the Ringlets》；卡特家族1928年录音后广为流传，民间版本歌词多有听误与改写。",
      "verse_selection_note_zh": "以下译1860年原版五节；贝兹演唱的是民间流传变体，个别词句与原版不同，不声称逐字对应录音。",
      "source_url": "https://en.wikipedia.org/wiki/Wildwood_Flower",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "I'll twine 'mid the ringlets",
              "zh": "我要把花编进我乌黑的鬈发里，"
            },
            {
              "original": "Of my raven black hair,",
              "zh": "编进那如乌鸦羽翼般的黑发；"
            },
            {
              "original": "The lilies so pale",
              "zh": "苍白的百合，"
            },
            {
              "original": "And the roses so fair,",
              "zh": "美丽的玫瑰，"
            },
            {
              "original": "The myrtle so bright",
              "zh": "明亮的桃金娘，"
            },
            {
              "original": "With an emerald hue,",
              "zh": "带着翡翠般的色泽，"
            },
            {
              "original": "And the pale aronatus",
              "zh": "还有苍白的aronatus花，"
            },
            {
              "original": "With eyes of bright blue.",
              "zh": "开着明亮的蓝色花心。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "I'll sing, and I'll dance,",
              "zh": "我要唱歌，我要跳舞，"
            },
            {
              "original": "My laugh shall be gay,",
              "zh": "我的笑声要欢畅；"
            },
            {
              "original": "I'll cease this wild weeping",
              "zh": "我要停止这放纵的哭泣，"
            },
            {
              "original": "Drive sorrow away,",
              "zh": "把忧伤赶走；"
            },
            {
              "original": "Tho' my heart is now breaking,",
              "zh": "尽管我的心正在破碎，"
            },
            {
              "original": "He never shall know,",
              "zh": "他永远不会知道，"
            },
            {
              "original": "That his name made me tremble",
              "zh": "他的名字曾让我颤抖，"
            },
            {
              "original": "And my pale cheek to glow.",
              "zh": "让我的苍白脸颊泛起红晕。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "I'll think of him never",
              "zh": "我永远不再想他，"
            },
            {
              "original": "I'll be wildly gay,",
              "zh": "我要纵情欢乐；"
            },
            {
              "original": "I'll charm ev'ry heart",
              "zh": "我要迷住每一颗心，"
            },
            {
              "original": "And the crowd I will sway,",
              "zh": "让众人随我摇摆；"
            },
            {
              "original": "I'll live yet to see him",
              "zh": "我要活着看见他"
            },
            {
              "original": "Regret the dark hour",
              "zh": "悔恨那个黑暗的时刻——"
            },
            {
              "original": "When he won, then neglected,",
              "zh": "他赢得了、又冷落了"
            },
            {
              "original": "The frail wildwood flower.",
              "zh": "那朵脆弱的野木之花。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "He told me he loved me,",
              "zh": "他曾告诉我他爱我，"
            },
            {
              "original": "And promis'd to love,",
              "zh": "许诺会爱我，"
            },
            {
              "original": "Through ill and misfortune,",
              "zh": "历经不幸与厄运，"
            },
            {
              "original": "All others above,",
              "zh": "胜过爱其他所有人；"
            },
            {
              "original": "Another has won him,",
              "zh": "如今另一个人赢得了他，"
            },
            {
              "original": "Ah! misery to tell;",
              "zh": "啊，说来多么痛苦；"
            },
            {
              "original": "He left me in silence",
              "zh": "他默默地离开了我，"
            },
            {
              "original": "No word of farewell!",
              "zh": "连一句告别的话也没有！"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "He taught me to love him,",
              "zh": "他教会了我爱他，"
            },
            {
              "original": "He call'd me his flower",
              "zh": "他称我为他的花，"
            },
            {
              "original": "That blossom'd for him",
              "zh": "为他绽放，"
            },
            {
              "original": "All the brighter each hour;",
              "zh": "每一小时都开得更明艳；"
            },
            {
              "original": "But I woke from my dreaming,",
              "zh": "但我从梦中醒来，"
            },
            {
              "original": "My idol was clay;",
              "zh": "我的偶像不过是泥塑；"
            },
            {
              "original": "My visions of love",
              "zh": "我对爱的幻想，"
            },
            {
              "original": "Have all faded away.",
              "zh": "已经全部消散。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez::Donna Donna": {
    "album": "Joan Baez",
    "album_year": 1960,
    "title": "Donna Donna",
    "category": "C",
    "songwriters": [
      "Sholom Secunda",
      "Aaron Zeitlin",
      "Arthur Kevess",
      "Teddi Schwartz"
    ],
    "language": "en",
    "theme_zh": "被绑上车送往集市的小牛仰望自由飞翔的燕子，农夫却责备它为何没有翅膀。",
    "interpretation_zh": "此歌源于1940至1941年纽约意第绪语音乐剧，原题与小牛有关，曲作者Sholom Secunda、原词Aaron Zeitlin，1950年代由Arthur Kevess与Teddi Schwartz译成英文，贝兹1960年的演唱使它广为人知。小牛与燕子的对照常被读作受迫害者与自由者的寓言，也有人联系到大屠杀背景，但这种解读的程度学界并无一致结论，宜作为听众的联想而非定论。农夫的责备最残酷：他把受害者的无力说成它自己的过错。副歌里风笑个不停，自然的漠然与人的残忍叠在一起。",
    "key_line_original": "whoever treasures freedom",
    "key_line_zh": "凡是珍视自由的人。",
    "listening_note_zh": "听副歌的“Donna”重复，像风声，也像无法回答的叹息。",
    "sources": [
      "https://music.apple.com/za/song/donna-donna/712143035",
      "https://www.letras.com/baez-joan/357979/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "一辆开往集市的车上，绑着一头眼神哀伤的小牛；它头顶上方，一只燕子迅捷地划过天空。被束缚者与自由者同框出现，命运的对照在开场便已确立，听众立刻明白小牛将去向何处。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "风放声大笑，笑得竭尽全力，整日不停、半个夏夜不休，随后是反复的“Donna”吟唱。自然并不为小牛悲伤，这种漠然的笑声反衬出弱者的孤单，也让副歌像一句没有答案的叹息。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "农夫呵斥小牛不要抱怨，反问是谁让它生而为牛，又问它为何不像骄傲自由的燕子那样长出翅膀飞翔。这番话把责任推给受害者，暴露了强者对弱者处境的冷漠与傲慢。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "结尾点明寓意：牛犊很容易被绑缚、被宰杀，至死也不知缘由；而凡是珍视自由的人，便像燕子一样学会了飞翔。自由在这里不是天赋，而是一种需要学习与争取的能力。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，琼·贝兹版）",
      "url": "https://music.apple.com/za/song/donna-donna/712143035",
      "provider": "Apple Music",
      "version": "Joan Baez",
      "language": "en",
      "notes": "已打开验证：页面标题为 Donna Donna by Joan Baez，标注 Song with Lyrics，1960年，时长3:12；歌词正文在Apple Music应用内显示。另有Letras琼版歌词页可作对照：https://www.letras.com/baez-joan/357979/（已验证标题、演唱者与完整歌词）。"
    }
  },
  "joan-baez::John Riley": {
    "album": "Joan Baez",
    "album_year": 1960,
    "title": "John Riley",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "少女拒绝陌生求婚者，坚守出海七年的恋人；陌生人正是归来的约翰·赖利本人。",
    "interpretation_zh": "这首歌被认为经17世纪英国民谣传统转述了《奥德赛》中奥德修斯试探妻子的母题：归来者先以假设试探——若他战死、溺亡或另娶，你怎么办？少女的回答层层递进：战死则随月亏而死，溺亡则守其记忆，另娶则祝福他们。最后一种回答最动人，因为忠贞不以占有为条件。贝兹的演唱平静克制，直到最后一节揭晓身份才轻轻一转，像多年等待忽然有了回音。注意它与爱尔兰移民士兵John Riley的现代歌曲无关，同名而已。",
    "key_line_original": "I am your long lost John Riley",
    "key_line_zh": "我就是你久别的约翰·赖利。",
    "listening_note_zh": "听最后一节揭晓前的停顿，七年的等待在一句话里落地。",
    "sources": [
      "https://en.wikipedia.org/wiki/John_Riley_(song)",
      "https://concord.com/news/craft-recordings-to-re-issue-joan-baezs-historic-debut-album-on-october-12th/"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统民谣，别名《A Fair Young Maid All in Her Garden》；故事母题常被追溯到《奥德赛》，经英国民谣传统流传。",
      "verse_selection_note_zh": "以下按流传较广的传统六节翻译；各版本在年数、措辞上有差异，贝兹另有加长版录音，不声称节次与本版录音完全一致。",
      "source_url": "https://en.wikipedia.org/wiki/John_Riley_(song)",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "A fair young maid all in her garden,",
              "zh": "一位美丽的少女在花园里，"
            },
            {
              "original": "A strange young man comes passing by",
              "zh": "一个陌生的年轻人走过；"
            },
            {
              "original": "Saying fair maid, will you marry me",
              "zh": "他说：美丽的姑娘，你愿意嫁给我吗？"
            },
            {
              "original": "And this answer was her reply",
              "zh": "她的回答是这样的——"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "No kind sir, I cannot marry thee",
              "zh": "不，好心的先生，我不能嫁给你，"
            },
            {
              "original": "For I've a love who sails all on the sea",
              "zh": "因为我的爱人在海上航行；"
            },
            {
              "original": "He's been gone for seven years",
              "zh": "他已经离开七年了，"
            },
            {
              "original": "But still no man shall marry me",
              "zh": "但我仍不会嫁给任何人。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Well what if he's in some battle slain",
              "zh": "那么，万一他已在某场战斗中阵亡，"
            },
            {
              "original": "Or drowned in the deep salt sea",
              "zh": "或溺死在深深的咸海里？"
            },
            {
              "original": "Or what if he's found another love",
              "zh": "又万一他已找到另一个爱人，"
            },
            {
              "original": "And he and his love both married be?",
              "zh": "他和他的爱人已经成婚了呢？"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "If he's in some battle slain",
              "zh": "如果他已在战斗中阵亡，"
            },
            {
              "original": "I will die, when the moon doth wane",
              "zh": "我将在月亮亏缺时死去；"
            },
            {
              "original": "And if he's drowned in the deep salt sea",
              "zh": "如果他溺死在深深的咸海里，"
            },
            {
              "original": "I'll be true to his memory",
              "zh": "我将忠于对他的记忆。"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "And if he's found another love",
              "zh": "如果他已找到另一个爱人，"
            },
            {
              "original": "And he and his love both married be",
              "zh": "他和他的爱人已经成婚，"
            },
            {
              "original": "Then I wish them health and happiness",
              "zh": "那我祝他们健康幸福，"
            },
            {
              "original": "Where they now dwell across the sea",
              "zh": "在他们如今居住的海那边。"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "He picked her up all in his arms",
              "zh": "他把她抱进怀里，"
            },
            {
              "original": "And kisses gave her one two and three",
              "zh": "亲吻她，一次、两次、三次，"
            },
            {
              "original": "Saying weep no more my own true love",
              "zh": "说道：别再哭了，我的真爱，"
            },
            {
              "original": "I am your long lost John Riley.",
              "zh": "我就是你久别的约翰·赖利。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez::Rake and Rambling Boy": {
    "album": "Joan Baez",
    "album_year": 1960,
    "title": "Rake and Rambling Boy",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "浪荡子自述走遍许多城市、娶了心爱的妻子，甚至为她抢劫大路，死后只愿骨殖泡在酒里、脚边放一只白鸽。",
    "interpretation_zh": "这是全碟最短、最轻快的一首，却装着民谣典型的浮动意象：浪荡子、为爱抢劫、死后不埋葬而泡在酒里，与《The Unfortunate Rake》等歌共享葬礼意象。叙述者毫无悔意——他爱妻子胜过生命，所以抢劫是爱的证明；白鸽放在脚边，是要让全世界知道他为爱而死。道德在歌里被爱情与江湖义气取代，听来像酒馆里的自吹自擂。贝兹唱得明快俏皮，与前后几首的沉重形成对照，也显示她早期曲目中不只有哀歌，还有这种带笑的亡命徒小调。",
    "key_line_original": "I love her dearer than I love my life",
    "key_line_zh": "我爱她胜过爱自己的生命。",
    "listening_note_zh": "全碟最短的一首，听它的轻快如何与死亡意象并存。",
    "sources": [
      "https://sonichits.com/video/Joan_Baez/Rake_%26_Rambling_Boy",
      "https://earlyblues.com/Essay%20-%20Tracing%20The%20Origins%20of%20Dying%20Crapshooters%20Blues%20-%20Chapter%20III.htm",
      "https://concord.com/news/craft-recordings-to-re-issue-joan-baezs-historic-debut-album-on-october-12th/"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统民谣，与《The Unfortunate Rake》一系共享死后葬礼等浮动歌词；19世纪末至20世纪初在美国流传的版本较多。",
      "verse_selection_note_zh": "以下按与贝兹演唱对应的传统三节加副歌翻译；其他版本节数与地名、葬礼细节不一，不声称与录音逐字完全一致。",
      "source_url": "https://sonichits.com/video/Joan_Baez/Rake_%26_Rambling_Boy",
      "sections": [
        {
          "heading_zh": "副歌",
          "lines": [
            {
              "original": "Well I'm a rake and ramblin' boy.",
              "zh": "我是个浪荡子、流浪汉，"
            },
            {
              "original": "There's many a city I did enjoy,",
              "zh": "许多城市我都游历过；"
            },
            {
              "original": "And now I've married me a pretty little wife",
              "zh": "如今我娶了一位美丽的小妻子，"
            },
            {
              "original": "And I love her dearer than I love my life.",
              "zh": "我爱她胜过爱自己的生命。"
            }
          ]
        },
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Oh, she was pretty, both neat and gay",
              "zh": "啊，她美丽、整洁又快活，"
            },
            {
              "original": "Caused me to rob the broad highway",
              "zh": "使我去抢劫那条大路；"
            },
            {
              "original": "Oh, yes, I robbed it, I do declare.",
              "zh": "哦，是的，我抢了，我坦白承认，"
            },
            {
              "original": "And I got myself ten thousand bail.",
              "zh": "还为自己弄到了一万保释金。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Oh when I die don't bury me at all",
              "zh": "啊，我死后不要埋葬我，"
            },
            {
              "original": "Place my bones in alcohol",
              "zh": "把我的骨殖泡在酒里；"
            },
            {
              "original": "And at my feet place a snow white dove",
              "zh": "在我脚边放一只雪白的鸽子，"
            },
            {
              "original": "To let the world know I died for love.",
              "zh": "让全世界知道，我是为爱而死。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez::Little Moses": {
    "album": "Joan Baez",
    "album_year": 1960,
    "title": "Little Moses",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "宗教民谣用五节唱完摩西的一生：尼罗河边的婴孩、红海分开、山上离世安息。",
    "interpretation_zh": "这首宗教叙事歌1905年以《Moses in the Bulrushes》之名被密苏里民俗学会采集，卡特家族1929年的录音使它广为流传，贝兹的版本与之相近。它把《出埃及记》的宏大叙事压缩成摇篮曲式的五幕：法老的女儿在河边发现婴孩、送回亲生母亲身边抚养、红海分开、最后在高山上离世。每节末尾两句重复，像主日学课堂的齐唱。值得注意的是歌里称以色列人为“犹太人”、称摩西为“小摩西”，亲切口吻使先知成了邻家孩子，这正是美国民间宗教歌的特色。",
    "key_line_original": "Little Moses, the servant of God",
    "key_line_zh": "小摩西，上帝的仆人。",
    "listening_note_zh": "听每节末尾重复句的摇篮曲感，宏大故事被唱得很亲切。",
    "sources": [
      "https://www.lizlyle.lofgrens.org/RmOlSngs/RTOS-LittleMoses.html",
      "https://maxhunter.missouristate.edu/songinformation.aspx?ID=156",
      "https://concord.com/news/craft-recordings-to-re-issue-joan-baezs-historic-debut-album-on-october-12th/"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统宗教民谣，1905年以《Moses in the Bulrushes》被采集；卡特家族1929年录音后流传更广。卡特家族的版权主张不改变底层传统文本的性质，此处只译传统歌词。",
      "verse_selection_note_zh": "以下按传统五节翻译，每节末尾重复句只译一次；各版本在河水清澈/蔚蓝等词上有差异，不声称与贝兹录音逐字完全一致。",
      "source_url": "https://www.lizlyle.lofgrens.org/RmOlSngs/RTOS-LittleMoses.html",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Away by the river so clear,",
              "zh": "在那清澈的河边，"
            },
            {
              "original": "The ladies were winding their way,",
              "zh": "女士们沿着小路走来；"
            },
            {
              "original": "While Pharaoh's little daughter stepped down in the water",
              "zh": "法老的小女儿走进水中，"
            },
            {
              "original": "To bathe in the cool of the day.",
              "zh": "在一天凉爽的时候沐浴。"
            },
            {
              "original": "Before it was dark, she opened the ark",
              "zh": "天黑之前，她打开了那只箱子，"
            },
            {
              "original": "And found the sweet infant was there.",
              "zh": "发现可爱的婴孩就在里面。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "And away by the waters so blue,",
              "zh": "在那蔚蓝的水边，"
            },
            {
              "original": "The infant was lonely and sad;",
              "zh": "婴孩孤单又悲伤；"
            },
            {
              "original": "She took him in pity and thought him so pretty,",
              "zh": "她怜悯地抱起他，觉得他多么可爱，"
            },
            {
              "original": "And it made little Moses so glad.",
              "zh": "这让小摩西非常高兴。"
            },
            {
              "original": "She called him her own, her beautiful son,",
              "zh": "她称他为自己的孩子、她美丽的儿子，"
            },
            {
              "original": "And sent for a nurse that was near.",
              "zh": "派人去请附近的乳母。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "And away by the river so clear,",
              "zh": "在那清澈的河边，"
            },
            {
              "original": "They carried that beautiful child,",
              "zh": "他们抱着那美丽的孩子，"
            },
            {
              "original": "To his own tender mother, his sister and brother,",
              "zh": "送到他温柔的母亲、姐姐和哥哥那里，"
            },
            {
              "original": "Little Moses looked happy and smiled.",
              "zh": "小摩西看上去快乐地微笑着。"
            },
            {
              "original": "His mother, so good, done all that she could",
              "zh": "他善良的母亲竭尽所能，"
            },
            {
              "original": "To rear him and teach him with care.",
              "zh": "细心地抚养他、教导他。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "And away by the sea that was red,",
              "zh": "在那红色的海边，"
            },
            {
              "original": "Little Moses, the servant of God,",
              "zh": "小摩西，上帝的仆人，"
            },
            {
              "original": "While in Him confided, the sea was divided",
              "zh": "当他信靠上帝时，海水分开了，"
            },
            {
              "original": "As upwards he lifted his rod.",
              "zh": "当他向上举起手杖。"
            },
            {
              "original": "The Jews safely crossed while Pharaoh's host",
              "zh": "以色列人平安渡过，而法老的军队"
            },
            {
              "original": "Was drownded in the waters and lost.",
              "zh": "淹没在水中，覆灭了。"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "And away on the mountain so high,",
              "zh": "在那高高的山上，"
            },
            {
              "original": "The last one that ever did see,",
              "zh": "那是他最后一次眺望；"
            },
            {
              "original": "While in his victorious, his hope was most glorious,",
              "zh": "他得胜之时，希望最为辉煌，"
            },
            {
              "original": "He'd soon o'er the Jordan be free.",
              "zh": "他很快就能渡过约旦河得自由。"
            },
            {
              "original": "When his labors did cease, he departed in peace,",
              "zh": "当他的劳苦结束，他平静地离世，"
            },
            {
              "original": "And rested in the Heavens above.",
              "zh": "安息在上面的天堂。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez::Mary Hamilton": {
    "album": "Joan Baez",
    "album_year": 1960,
    "title": "Mary Hamilton",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "女王的侍女玛丽·汉密尔顿生下孩子后将其溺死，被判绞刑，临刑前感叹昨夜四个玛丽、今夜只剩三个。",
    "interpretation_zh": "这是Child民谣第173号，苏格兰传统叙事歌。玛丽的真实身份历来有争议：有人联系到苏格兰女王玛丽的四位侍女，有人联系到1719年在俄国宫廷被处死的同名女子，歌词本身把不同传说揉在了一起，不能当作确切史实。贝兹的版本把地点设在格拉斯哥，叙事完整而冷静：消息传遍厨房与大厅、女王质问、她先否认后承认、穿白衣赴刑、国王迟来的挽留、最后以四个玛丽的点名收尾。最残忍的是对比——她曾为女王梳头、洗脚，如今报酬是绞架。贝兹近六分钟的演唱几乎不带煽情，让故事的寒意自己显现。",
    "key_line_original": "Tonight there'll be but three",
    "key_line_zh": "今夜将只剩下三个。",
    "listening_note_zh": "全碟最长的一首，听叙事如何一步步收紧到最后的点名。",
    "sources": [
      "https://en.wikipedia.org/wiki/Mary_Hamilton",
      "https://sacred-texts.com:8443/book/the-english-and-scottish-popular-ballads/173-mary-hamilton",
      "https://concord.com/news/craft-recordings-to-re-issue-joan-baezs-historic-debut-album-on-october-12th/"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "苏格兰传统民谣，Child第173号、Roud第79号；主人公身份有多种说法，歌词混合了不同传说，史实成分不确定。",
      "verse_selection_note_zh": "以下按与贝兹叙事对应的传统文本翻译（地点取格拉斯哥一系）；Child集中的苏格兰语版本在地点、节数上差异很大，不声称与录音逐节完全一致。",
      "source_url": "https://en.wikipedia.org/wiki/Mary_Hamilton",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Word is to the kitchen gone, and word is to the hall,",
              "zh": "消息传到了厨房，消息传到了大厅，"
            },
            {
              "original": "And word is up to Madam the Queen, and that is the worst of all:",
              "zh": "消息传到了女王陛下那里，那是最糟糕的："
            },
            {
              "original": "That Mary Hamilton has borne a babe",
              "zh": "玛丽·汉密尔顿生下了一个孩子，"
            },
            {
              "original": "To the highest Stuart of all.",
              "zh": "是与最高贵的斯图亚特所生。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Arise, arise, Mary Hamilton, arise and tell to me",
              "zh": "起来，起来，玛丽·汉密尔顿，起来告诉我，"
            },
            {
              "original": "What thou did with thy sweet babe",
              "zh": "你把你那可爱的孩子怎么了，"
            },
            {
              "original": "I saw and heard weep by thee.",
              "zh": "我看见、听见他在你身旁哭泣。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "I put him in his cradle, I rocked him all to sleep;",
              "zh": "我把他放进摇篮，摇他入睡；"
            },
            {
              "original": "And though he sleep or though he wake,",
              "zh": "无论他睡着还是醒着，"
            },
            {
              "original": "This precious child to keep.",
              "zh": "都要守着这个珍贵的孩子。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "Arise, arise, Mary Hamilton, arise and come with me;",
              "zh": "起来，起来，玛丽·汉密尔顿，起来跟我走；"
            },
            {
              "original": "There is a wedding in Glasgow town,",
              "zh": "格拉斯哥城里有一场婚礼，"
            },
            {
              "original": "This night we'll go and see.",
              "zh": "今夜我们去看看。"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "She put not on her robes of black, nor her robes of brown,",
              "zh": "她没有穿黑色的袍子，也没有穿棕色的袍子，"
            },
            {
              "original": "But she put on her robes of white,",
              "zh": "而是穿上了白色的袍子，"
            },
            {
              "original": "To ride into Glasgow town.",
              "zh": "骑马进入格拉斯哥城。"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "And as she rode into Glasgow town, the city for to see,",
              "zh": "当她骑进格拉斯哥城、观看这座城市时，"
            },
            {
              "original": "Oh tie a napkin round my eyes,",
              "zh": "啊，把手帕系在我眼睛上，"
            },
            {
              "original": "And let me not see to die.",
              "zh": "不要让我看见自己死去。"
            }
          ]
        },
        {
          "heading_zh": "第七节",
          "lines": [
            {
              "original": "You need not weep for me, she cried, you need not weep for me;",
              "zh": "你们不必为我哭泣，她喊道，你们不必为我哭泣；"
            },
            {
              "original": "For I have done a deed of shame",
              "zh": "因为我做了一件羞耻的事，"
            },
            {
              "original": "And must hang on the gallows tree.",
              "zh": "必须吊死在绞架上。"
            }
          ]
        },
        {
          "heading_zh": "第八节",
          "lines": [
            {
              "original": "Last night I washed the Queen's feet, and put the gold in her hair;",
              "zh": "昨夜我为女王洗脚，把金饰放进她的头发；"
            },
            {
              "original": "And now I've gotten for my reward",
              "zh": "如今我得到的报酬，"
            },
            {
              "original": "The gallows to be my share.",
              "zh": "是绞架归我所有。"
            }
          ]
        },
        {
          "heading_zh": "第九节",
          "lines": [
            {
              "original": "Then by and came the King himself, looked up with a pitying eye;",
              "zh": "随后国王亲自来了，带着怜悯的目光抬头看；"
            },
            {
              "original": "Come down, come down, Mary Hamilton,",
              "zh": "下来吧，下来吧，玛丽·汉密尔顿，"
            },
            {
              "original": "Tonight you will dine with me.",
              "zh": "今夜你将与我共进晚餐。"
            }
          ]
        },
        {
          "heading_zh": "第十节",
          "lines": [
            {
              "original": "Last night there were four Maries;",
              "zh": "昨夜有四个玛丽；"
            },
            {
              "original": "Tonight there'll be but three:",
              "zh": "今夜将只剩下三个："
            },
            {
              "original": "There was Mary Beaton and Mary Seton",
              "zh": "有玛丽·比顿和玛丽·西顿，"
            },
            {
              "original": "And Mary Carmichael and me.",
              "zh": "还有玛丽·卡迈克尔和我。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez::Henry Martin": {
    "album": "Joan Baez",
    "album_year": 1960,
    "title": "Henry Martin",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "苏格兰三兄弟抽签决定谁去海上抢劫维持生计，幼弟亨利·马丁击沉了拒绝停船的富商船。",
    "interpretation_zh": "这是Child民谣第250号，常与《Andrew Bartin》混淆，主人公名字在各版本中多变；有学者认为它源于亨利八世时期巴顿兄弟海上劫掠的史事，但这一联系并不确凿。歌的道德立场耐人寻味：抢劫被写成维持兄弟生计的不得已，商船拒绝降帆也被写得理直气壮，两边都不退让，于是两三个小时的炮战以沉船收场。坏消息传到伦敦、全船人溺亡的结尾没有欢呼，只有海盗扬帆而去。贝兹的演唱带着进行曲般的步伐，每节重复的词组像船桨的节奏。",
    "key_line_original": "To maintain his two brothers and he",
    "key_line_zh": "为了养活他的两个哥哥和他自己。",
    "listening_note_zh": "听每节中重复词组的桨声节奏，以及结尾坏消息的冷峻。",
    "sources": [
      "https://www.contemplator.com/child/hmartin.html",
      "https://archive.sacred-texts.com/neu/eng/child/ch250.htm",
      "https://concord.com/news/craft-recordings-to-re-issue-joan-baezs-historic-debut-album-on-october-12th/"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统海盗民谣，Child第250号；主人公姓名各版本不一，与16世纪巴顿兄弟史事的联系为学者推测，未有定论。",
      "verse_selection_note_zh": "以下按流传较广的传统文本翻译并合并节内重复词组；各版本节数与措辞不一，不声称与贝兹录音逐节完全一致。",
      "source_url": "https://www.contemplator.com/child/hmartin.html",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "There were three brothers in merry Scotland,",
              "zh": "快乐的苏格兰有三兄弟，"
            },
            {
              "original": "In merry Scotland there were three,",
              "zh": "在快乐的苏格兰，他们有三人；"
            },
            {
              "original": "And they did cast lots which of them should go",
              "zh": "他们抽签决定谁去，"
            },
            {
              "original": "And turn robber all on the salt sea.",
              "zh": "到咸海上去做强盗。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "The lot it fell first upon Henry Martin,",
              "zh": "签先落在了亨利·马丁身上，"
            },
            {
              "original": "The youngest of all three;",
              "zh": "他是三人中最年轻的；"
            },
            {
              "original": "That he should turn robber all on the salt sea,",
              "zh": "他要到咸海上去做强盗，"
            },
            {
              "original": "For to maintain his two brothers and he.",
              "zh": "为了养活他的两个哥哥和他自己。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "He had not been sailing but a long winter's night",
              "zh": "他航行了不过一个漫长的冬夜，"
            },
            {
              "original": "And a part of a short winter's day,",
              "zh": "和短暂冬日的一部分，"
            },
            {
              "original": "Before he espied a stout lofty ship",
              "zh": "便望见一艘坚固高大的船，"
            },
            {
              "original": "Come sailing down on him straight way.",
              "zh": "径直朝他驶来。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "Hullo! Hullo! cried Henry Martin,",
              "zh": "喂！喂！亨利·马丁喊道，"
            },
            {
              "original": "What makes you sail so nigh?",
              "zh": "你为何驶得这么近？"
            },
            {
              "original": "I'm a rich merchant bound for fair London town,",
              "zh": "我是个富商，要去美丽的伦敦城，"
            },
            {
              "original": "Will you please for to let me pass by?",
              "zh": "请你让我过去好吗？"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "Oh no! Oh no! cried Henry Martin,",
              "zh": "哦不！哦不！亨利·马丁喊道，"
            },
            {
              "original": "That thing it never could be,",
              "zh": "那是绝不可能的事，"
            },
            {
              "original": "For I am turned robber all on the salt sea",
              "zh": "因为我已在咸海上做了强盗，"
            },
            {
              "original": "For to maintain my brothers and me.",
              "zh": "为了养活我的哥哥们和我自己。"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "Come lower your topsail and brail up your mizz'n",
              "zh": "降下你的顶帆，收起你的后桅帆，"
            },
            {
              "original": "And bring your ship under my lee,",
              "zh": "把你的船驶到我的下风处；"
            },
            {
              "original": "Or I will give you a full flowing ball,",
              "zh": "否则我将给你一发炮弹，"
            },
            {
              "original": "And your dear bodies drown in the salt sea.",
              "zh": "让你们的身体淹死在咸海里。"
            }
          ]
        },
        {
          "heading_zh": "第七节",
          "lines": [
            {
              "original": "Oh no! we won't lower our lofty topsail,",
              "zh": "哦不！我们不会降下高高的顶帆，"
            },
            {
              "original": "Nor bow ourselves under your lee,",
              "zh": "也不会在你的下风处低头；"
            },
            {
              "original": "And you shan't take from us our rich merchant goods",
              "zh": "你休想夺走我们富商的货物，"
            },
            {
              "original": "Nor point our bold guns to the sea.",
              "zh": "也休想让我们的炮口转向大海。"
            }
          ]
        },
        {
          "heading_zh": "第八节",
          "lines": [
            {
              "original": "With broadside and broadside and at it they went",
              "zh": "他们一轮轮舷炮齐射，交战起来，"
            },
            {
              "original": "For fully two hours or three,",
              "zh": "整整两三个小时，"
            },
            {
              "original": "Till Henry Martin gave to her the deathshot,",
              "zh": "直到亨利·马丁给了她致命一击，"
            },
            {
              "original": "And straight to the bottom went she.",
              "zh": "她径直沉到了海底。"
            }
          ]
        },
        {
          "heading_zh": "第九节",
          "lines": [
            {
              "original": "Bad news, bad news, to old England came,",
              "zh": "坏消息，坏消息，传到了老英格兰，"
            },
            {
              "original": "Bad news to fair London Town,",
              "zh": "坏消息传到了美丽的伦敦城："
            },
            {
              "original": "There's been a rich vessel and she's cast away,",
              "zh": "有一艘富商的船失事了，"
            },
            {
              "original": "And all of her merry men drowned.",
              "zh": "她船上所有快乐的水手都淹死了。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez::El Preso Número Nueve": {
    "album": "Joan Baez",
    "album_year": 1960,
    "title": "El Preso Número Nueve",
    "category": "C",
    "songwriters": [
      "Roberto Cantoral"
    ],
    "language": "es",
    "theme_zh": "九号囚犯黎明前将被处决，他向神父坦承杀了妻子与不忠的朋友，却毫无悔意，誓言来世还要追杀他们。",
    "interpretation_zh": "此歌由墨西哥词曲作者Roberto Cantoral创作（有些资料署名Cantoral兄弟），是ranchera传统中的名曲，贝兹以西班牙语演唱，为专辑收尾。叙事采用倒叙：先写囚室告解，再回溯他本是正派人、回家撞见爱人在情敌怀中、怒火中烧酿成命案，最后号角响起、行刑队列队，他走向刑场仍重复不悔的誓言。歌的张力在于宗教形式与内容的冲突——告解本应带来忏悔，他却把告解当作宣战书，甚至说要到阴间继续追杀。以现代眼光看，它歌颂的是危险的占有欲，听时宜保持距离。",
    "key_line_original": "Padre, no me arrepiento",
    "key_line_zh": "神父，我不后悔。",
    "listening_note_zh": "听副歌每次回来时誓言的加重，以及结尾走向刑场的步伐感。",
    "sources": [
      "https://www.letras.com/baez-joan/362004/",
      "https://mudcat.org/detail.cfm?messages__Message_ID=1317295"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "九号囚犯将被听取告解，他在囚室里与监狱神父祈祷；黎明之前他将被处死，因为他杀了妻子和一个不忠的朋友。开场即交代死刑的时限，告解的场景因此格外紧迫。"
      },
      {
        "label_zh": "告白",
        "meaning_zh": "他在告解中直言：人是我杀的，没错；若能重生，我还会再杀他们。这不是忏悔，而是当着神父的面重申杀意，把告解仪式变成了对自己行为的再次确认。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "他对神父说自己不后悔，也不惧怕永恒；他相信天上的至高者自会审判，而他要追随那两人的脚步，到阴间去寻找他们。复仇的执念甚至超越了死亡本身。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "回溯往事：九号囚犯本是个很正派的人，那夜他满心欢喜地回到小屋，却看见爱人躺在情敌怀里，胸中怒火燃起，再也无法忍耐。命案的缘由至此交代清楚。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "号角响起，行刑队列队，他走向刑场时仍重复那段誓言：不后悔、不惧永恒、要到阴间追寻他们。歌在走向死亡的步伐中结束，没有救赎，也没有动摇。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整西班牙语歌词（Letras，琼·贝兹版）",
      "url": "https://www.letras.com/baez-joan/362004/",
      "provider": "Letras.com",
      "version": "Joan Baez",
      "language": "es",
      "notes": "已打开验证：页面标题为 EL PRESO NÚMERO NUEVE - Joan Baez，正文为完整西班牙语歌词。未找到可信的Shazam/Apple琼版歌词页，故采用Letras琼版页。"
    }
  },
  "joan-baez-vol-2::Wagoner's Lad": {
    "album": "Joan Baez, Vol. 2",
    "album_year": 1961,
    "title": "Wagoner's Lad",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "贫穷恋人被门第拆散，女子控诉女人一生受制",
    "interpretation_zh": "开篇不是情话，而是一句近乎宣言的控诉：女人先受父母管束，嫁人后又受丈夫支配。叙述者爱上赶车人的儿子，父母嫌他贫穷、不配进门；她几次用喂马、修车等借口挽留，他却一一推辞，驾车离去。贝兹以清亮女声唱这首阿巴拉契亚民歌，使私人别离带上女性命运的普遍重量：阻力不只来自一对父母，也来自整个把婚姻当作财产与身份安排的旧秩序。",
    "key_line_original": "Hard is the fortune of all womankind",
    "key_line_zh": "所有女人的命运都如此艰难",
    "listening_note_zh": "留意开头的宣言式唱法，以及对话段落中挽留与推辞的一问一答；结尾没有哭喊，只有车轮远去的决绝。",
    "sources": [
      "https://peggyseeger.bandcamp.com/track/wagoners-lad",
      "https://www.deaddisc.com/songs/Wagoners_Lad.htm",
      "https://en.wikipedia.org/wiki/Joan_Baez,_Vol._2"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "源于英美口传传统，开头数行可追溯到18世纪英国歌曲，后与阿巴拉契亚的赶车人恋歌合流；1928年Buell Kazee的录音使这一文本广为人知。",
      "verse_selection_note_zh": "译文依据传统文本（与Kazee一系相近的五节）；各版本节序与个别词句有出入，不声称与贝兹录音逐字逐节完全一致。",
      "source_url": "https://www.traditionalmusic.co.uk/old-time-music/old-time-songs/pdf/wagoners_lad.pdf",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Hard is the fortune of all womankind",
              "zh": "所有女人的命运都如此艰难"
            },
            {
              "original": "They're always controlled, they're always confined",
              "zh": "她们总是受人管束，总是被束缚"
            },
            {
              "original": "Controlled by their parents until they are wives",
              "zh": "出嫁前受父母管束"
            },
            {
              "original": "Then slaves to their husbands the rest of their lives",
              "zh": "嫁人后余生又成了丈夫的奴仆"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "I am a poor girl, my fortune is sad",
              "zh": "我是个贫穷的姑娘，命运悲伤"
            },
            {
              "original": "I've always been courted by the wagoner's lad",
              "zh": "赶车人的儿子一直追求我"
            },
            {
              "original": "He courted me daily, by night and by day",
              "zh": "他日夜向我求爱"
            },
            {
              "original": "And now he is loaded and going away",
              "zh": "如今他装好车，要远行了"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Your parents don't like me because I am poor",
              "zh": "你的父母不喜欢我，因为我贫穷"
            },
            {
              "original": "They say I'm not worthy of entering your door",
              "zh": "他们说我不配踏进你家的门"
            },
            {
              "original": "I work for my living, my money's my own",
              "zh": "我靠劳动谋生，钱是我自己挣的"
            },
            {
              "original": "And if they don't like me they can leave me alone",
              "zh": "他们若不喜欢我，尽管别理我"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "Your horses are hungry, go feed them some hay",
              "zh": "你的马饿了，去喂它们些干草吧"
            },
            {
              "original": "Come sit down beside me as long as you stay",
              "zh": "你停留多久，就在我身边坐多久"
            },
            {
              "original": "My horses ain't hungry, they won't eat your hay",
              "zh": "我的马不饿，不会吃你的干草"
            },
            {
              "original": "So fare you well, darling, I'll be on my way",
              "zh": "再见了，亲爱的，我要上路了"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "Your wagon needs greasing, your whip is to mend",
              "zh": "你的车需要上油，鞭子也该修了"
            },
            {
              "original": "Come sit down here by me as long as you can",
              "zh": "能停多久，就在我身边坐多久"
            },
            {
              "original": "My wagon is greasy, my whip's in my hand",
              "zh": "我的车已上好油，鞭子握在手里"
            },
            {
              "original": "So fare you well, darling, no longer to stand",
              "zh": "再见了，亲爱的，我不能再停留"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-vol-2::The Trees They Do Grow High": {
    "album": "Joan Baez, Vol. 2",
    "album_year": 1961,
    "title": "The Trees They Do Grow High",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "包办的少年婚姻：新娘等丈夫长大，却等来早逝",
    "interpretation_zh": "这是一首关于童婚与包办婚姻的苏格兰—英格兰传统叙事歌。女子被嫁给年纪太小的少年，父亲用门第与将来安慰她，她只能把他送去读书、系上丝带标明已婚。时间残酷地快进：十六岁成婚、十七岁做父亲、十八岁坟上已长青草。树木年年长高、绿叶年年回来，人却没有等到长大。贝兹克制的演唱让年龄数字一节节落下，像丧钟，也像对旧式婚姻安排的无声控诉。",
    "key_line_original": "The bonny lad was young, but a-growing",
    "key_line_zh": "那俊俏的少年还小，却正在长大",
    "listening_note_zh": "注意每节末尾“正在长大”的重复如何由希望变成反讽；最后树叶意象回来时，意味已全然不同。",
    "sources": [
      "https://en.wikisource.org/wiki/Page:Folk_Songs_from_Somerset.djvu/56",
      "https://www.contemplator.com/england/treehigh.html"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "又名Long a-Growing、Daily Growing等，18世纪已有刊本，故事常被联系到17世纪苏格兰少年领主的婚姻，但并无确证。",
      "verse_selection_note_zh": "译文依据《Folk Songs from Somerset》所收六节公版文本；其他版本少年年龄与节数不同，不声称与贝兹录音选节完全相同。",
      "source_url": "https://en.wikisource.org/wiki/Page:Folk_Songs_from_Somerset.djvu/56",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "The trees they do grow high, and the leaves they do grow green",
              "zh": "树木确实长得高，叶子确实长得绿"
            },
            {
              "original": "But the time is gone and past, my love, that you and I have seen",
              "zh": "可是亲爱的，你我共度的时光已经过去"
            },
            {
              "original": "It's a cold winter's night, my love, when you and I must bide alone",
              "zh": "亲爱的，那是寒冷的冬夜，你我只能独自守候"
            },
            {
              "original": "The bonny lad was young, but a-growing",
              "zh": "那俊俏的少年还小，却正在长大"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "O father, dear father, I fear you've done me harm",
              "zh": "啊父亲，亲爱的父亲，我怕您害了我"
            },
            {
              "original": "You've married me to a bonny boy, but I fear he is too young",
              "zh": "您把我嫁给一个俊俏男孩，可我怕他太年幼"
            },
            {
              "original": "O daughter, dearest daughter, but if you stay at home with me",
              "zh": "啊女儿，最亲爱的女儿，你若留在家里陪我"
            },
            {
              "original": "A lady you shall be, while he's growing",
              "zh": "在他长大期间，你会过上贵妇人的生活"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "We will send him to the college for one year or two",
              "zh": "我们送他去学院读一两年书"
            },
            {
              "original": "And then perhaps in time, my love, a man he may grow",
              "zh": "亲爱的，或许过些时候他就能长成男人"
            },
            {
              "original": "I will buy you white ribbons to tie about his bonny waist",
              "zh": "我要买白丝带系在他俊俏的腰间"
            },
            {
              "original": "To let the ladies know that he's married",
              "zh": "好让姑娘们知道他已经结婚"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "At the age of sixteen, O he was a married man",
              "zh": "十六岁时，啊，他已是成婚的男人"
            },
            {
              "original": "At the age of seventeen, he was the father of a son",
              "zh": "十七岁时，他已是一个儿子的父亲"
            },
            {
              "original": "At the age of eighteen, my love, his grave it was a-growing green",
              "zh": "十八岁时，亲爱的，他的坟上已长满青草"
            },
            {
              "original": "And so she saw the end of his growing",
              "zh": "于是她看见了他成长的终点"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "She made her love a shroud of the holland, O so fine",
              "zh": "她为爱人缝制细麻布寿衣，啊，那样精细"
            },
            {
              "original": "And every stitch she put in it, the tears came trinkling down",
              "zh": "她每缝一针，眼泪便簌簌落下"
            },
            {
              "original": "O once I had a sweetheart, but now I have got never a one",
              "zh": "啊，我曾经有过爱人，如今却一个也没有了"
            },
            {
              "original": "So fare you well, my own true love, for ever",
              "zh": "永别了，我真正的爱人，永别了"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "The trees they do grow high, and the leaves they do grow green",
              "zh": "树木确实长得高，叶子确实长得绿"
            },
            {
              "original": "But the time is gone and past, my love, that you and I have seen",
              "zh": "可是亲爱的，你我共度的时光已经过去"
            },
            {
              "original": "It's a cold winter's night, my love, when you and I must bide alone",
              "zh": "亲爱的，那是寒冷的冬夜，你我只能独自守候"
            },
            {
              "original": "So fare you well, my own true love, for ever",
              "zh": "永别了，我真正的爱人，永别了"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-vol-2::The Lily of the West": {
    "album": "Joan Baez, Vol. 2",
    "album_year": 1961,
    "title": "The Lily of the West",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "嫉妒杀人叙事歌：被背叛者仍爱着“西部的百合”",
    "interpretation_zh": "叙述者在路易斯维尔爱上来自列克星敦的弗洛拉，称她为“西部的百合”；她却转向地位更高的男子。他在树林里撞见两人，嫉妒之下拔刀刺死情敌，受审后等待绞刑。最刺人的是结尾：明知她背叛、自己将死，他仍说爱她。贝兹以女性声音唱男性叙述者的自白，不改性别，反而让占有欲与痴情的纠缠更显赤裸；这也是传统谋杀叙事歌常见的道德暧昧——忏悔与执迷同时存在。",
    "key_line_original": "I love my faithless Flora",
    "key_line_zh": "我爱我那不忠的弗洛拉",
    "listening_note_zh": "听每节末尾“西部的百合”如何从赞美逐渐变成控诉与挽歌；旋律与《Lakes of Pontchartrain》同属一族。",
    "sources": [
      "https://en.wikipedia.org/wiki/Lily_of_the_West",
      "https://www.contemplator.com/america/lilywest.html"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "英爱街头歌谣（broadside）传统，19世纪在英格兰、爱尔兰广为流传，后传入美国，地名与女主角名字随版本变化。",
      "verse_selection_note_zh": "译文依据流传较广的美国文本五节；英爱版本地名、结局（有的获释远行）不同，不声称与贝兹录音逐节完全一致。",
      "source_url": "https://www.contemplator.com/america/lilywest.html",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "When first I came to Louisville",
              "zh": "当我初到路易斯维尔"
            },
            {
              "original": "Some pleasure there to find",
              "zh": "想在那里寻些欢乐"
            },
            {
              "original": "A damsel there from Lexington",
              "zh": "一位来自列克星敦的姑娘"
            },
            {
              "original": "Was pleasing to my mind",
              "zh": "令我心生爱慕"
            },
            {
              "original": "Her rosy cheeks, her ruby lips",
              "zh": "她玫瑰色的脸颊、红宝石般的嘴唇"
            },
            {
              "original": "Like arrows pierced my breast",
              "zh": "像箭一样刺穿我的胸膛"
            },
            {
              "original": "The name she bore was Flora",
              "zh": "她的名字叫弗洛拉"
            },
            {
              "original": "The Lily of the West",
              "zh": "西部的百合"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "I courted lovely Flora",
              "zh": "我追求可爱的弗洛拉"
            },
            {
              "original": "And to her I was so kind",
              "zh": "待她那样温柔体贴"
            },
            {
              "original": "But she went to another man",
              "zh": "她却投向另一个男人"
            },
            {
              "original": "It nearly wrecked my mind",
              "zh": "几乎令我心神崩溃"
            },
            {
              "original": "She robbed me of my freedom",
              "zh": "她夺走了我的自由"
            },
            {
              "original": "Deprived me of my rest",
              "zh": "使我不得安宁"
            },
            {
              "original": "Betrayed was I by Flora",
              "zh": "我被弗洛拉背叛了"
            },
            {
              "original": "The Lily of the West",
              "zh": "西部的百合"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "He met her in a shady grove",
              "zh": "他在幽暗的树林里与她相会"
            },
            {
              "original": "This man of high degree",
              "zh": "这个地位高贵的人"
            },
            {
              "original": "I saw him kiss my Flora",
              "zh": "我看见他亲吻我的弗洛拉"
            },
            {
              "original": "And it sure did things to me",
              "zh": "那景象深深刺痛了我"
            },
            {
              "original": "She told me he was just a friend",
              "zh": "她对我说他只是朋友"
            },
            {
              "original": "But still I was depressed",
              "zh": "可我依然忧郁难平"
            },
            {
              "original": "Betrayed was I by Flora",
              "zh": "我被弗洛拉背叛了"
            },
            {
              "original": "The Lily of the West",
              "zh": "西部的百合"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "I stepped up to my rival",
              "zh": "我走向我的情敌"
            },
            {
              "original": "With my dagger in my hand",
              "zh": "手里握着匕首"
            },
            {
              "original": "I seized him by the collar",
              "zh": "我揪住他的衣领"
            },
            {
              "original": "It's not hard to understand",
              "zh": "这并不难理解"
            },
            {
              "original": "That, blinded by my jealousy",
              "zh": "嫉妒蒙蔽了我的双眼"
            },
            {
              "original": "I pierced him in the breast",
              "zh": "我刺穿了他的胸膛"
            },
            {
              "original": "Betrayed was I by Flora",
              "zh": "我被弗洛拉背叛了"
            },
            {
              "original": "The Lily of the West",
              "zh": "西部的百合"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "The trial was held, I made my plea",
              "zh": "审判举行，我作了申辩"
            },
            {
              "original": "But 'twas of no avail",
              "zh": "却毫无用处"
            },
            {
              "original": "Now I await the hangman",
              "zh": "如今我在等刽子手"
            },
            {
              "original": "In a stinkin' rotten jail",
              "zh": "身处臭气熏天的破牢房"
            },
            {
              "original": "But though I give my all away",
              "zh": "尽管我付出了一切"
            },
            {
              "original": "And though my life is messed",
              "zh": "尽管我的人生已经毁了"
            },
            {
              "original": "I love my faithless Flora",
              "zh": "我仍爱我那不忠的弗洛拉"
            },
            {
              "original": "The Lily of the West",
              "zh": "西部的百合"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-vol-2::Silkie": {
    "album": "Joan Baez, Vol. 2",
    "album_year": 1961,
    "title": "Silkie",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "海豹人传说：人间母亲、海中父亲与预言中的枪声",
    "interpretation_zh": "这是Child民谣第113号，来自设得兰与奥克尼的海豹人（selkie）传说。凡人乳母抱着孩子歌唱，不知孩子父亲是谁；男人现身承认自己陆上为人、海中为海豹，家在苏尔礁。他留下金子，许诺夏天来带儿子学游泳，并预言她将嫁给一个枪手，而枪手的第一枪会同时射杀他和孩子。全歌只有七节，却把异类之恋、母子分离与宿命压缩得令人窒息；贝兹空灵的嗓音正适合这片寒冷海域。",
    "key_line_original": "I am a man upon the land",
    "key_line_zh": "我在陆地上是人",
    "listening_note_zh": "原文为苏格兰方言，听时可对照译文；注意预言在结尾戛然而止，悲剧并未演出，却已注定。",
    "sources": [
      "https://archive.sacred-texts.com/neu/eng/child/ch113.htm",
      "https://en.wikipedia.org/wiki/The_Great_Silkie_of_Sule_Skerry"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "设得兰短版1850年代刊出，后收入Francis James Child《英格兰与苏格兰流行民谣》第113号；奥克尼版本更长。",
      "verse_selection_note_zh": "译文依据Child所收七节苏格兰方言文本；贝兹演唱的个别词句可能经现代拼写调整，不声称逐字相同。",
      "source_url": "https://archive.sacred-texts.com/neu/eng/child/ch113.htm",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "An eartly nourris sits and sings",
              "zh": "一位凡间乳母坐着歌唱"
            },
            {
              "original": "And aye she sings, Ba, lily wean!",
              "zh": "她一直唱着：睡吧，我可爱的孩子！"
            },
            {
              "original": "Little ken I my bairn's father",
              "zh": "我几乎不知道我孩子的父亲是谁"
            },
            {
              "original": "Far less the land that he staps in",
              "zh": "更不知道他栖身的土地在哪里"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Then ane arose at her bed-fit",
              "zh": "这时一个身影在她床脚站起"
            },
            {
              "original": "An a grumly guest I'm sure was he",
              "zh": "我敢说，那是位阴郁的客人"
            },
            {
              "original": "Here am I, thy bairn's father",
              "zh": "他说：我在这里，我是你孩子的父亲"
            },
            {
              "original": "Although that I be not comelie",
              "zh": "尽管我并不俊美"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "I am a man, upo the lan",
              "zh": "我在陆地上是人"
            },
            {
              "original": "An I am a silkie in the sea",
              "zh": "在海里我是海豹人"
            },
            {
              "original": "And when I'm far and far frae lan",
              "zh": "当我远离陆地之时"
            },
            {
              "original": "My dwelling is in Sule Skerrie",
              "zh": "我的家在苏尔礁"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "It was na weel, quo the maiden fair",
              "zh": "这不好，美丽的姑娘说"
            },
            {
              "original": "It was na weel, indeed, quo she",
              "zh": "这实在不好，她说"
            },
            {
              "original": "That the Great Silkie of Sule Skerrie",
              "zh": "苏尔礁的大海豹人"
            },
            {
              "original": "Suld hae come and aught a bairn to me",
              "zh": "竟来让我怀上一个孩子"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "Now he has taen a purse of goud",
              "zh": "他拿出一袋金子"
            },
            {
              "original": "And he has pat it upo her knee",
              "zh": "放在她的膝上"
            },
            {
              "original": "Sayin, Gie to me my little young son",
              "zh": "说道：把我的小儿子给我"
            },
            {
              "original": "An tak thee up thy nourris-fee",
              "zh": "你拿去你的哺乳酬金吧"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "An it sall come to pass on a simmer's day",
              "zh": "将来某个夏日"
            },
            {
              "original": "When the sin shines het on evera stane",
              "zh": "当太阳炽热地照着每一块石头"
            },
            {
              "original": "That I will tak my little young son",
              "zh": "我会带走我的小儿子"
            },
            {
              "original": "An teach him for to swim the faem",
              "zh": "教他在浪花里游泳"
            }
          ]
        },
        {
          "heading_zh": "第七节",
          "lines": [
            {
              "original": "An thu sall marry a proud gunner",
              "zh": "而你将嫁给一个骄傲的枪手"
            },
            {
              "original": "An a proud gunner I'm sure he'll be",
              "zh": "我敢说，他会是个骄傲的枪手"
            },
            {
              "original": "An the very first schot that ere he schoots",
              "zh": "他开的第一枪"
            },
            {
              "original": "He'll schoot baith my young son and me",
              "zh": "就会同时射杀我的小儿子和我"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-vol-2::Engine 143": {
    "album": "Joan Baez, Vol. 2",
    "album_year": 1961,
    "title": "Engine 143",
    "category": "D",
    "songwriters": [
      "Traditional",
      "A.P. Carter (credited in some metadata)"
    ],
    "language": "en",
    "theme_zh": "火车事故叙事歌：年轻司机与他所爱的机车同死",
    "interpretation_zh": "歌曲源于1890年切萨皮克与俄亥俄铁路“Fast Flying Virginian”列车在西弗吉尼亚州欣顿附近撞上落石的真实事故，司机乔治·阿利为停车救乘客而死。民谣大幅改写了事实：母亲的警告、为赶时间冒险、临终对143号机车的告白，多属传说加工。版权上它属D类：底层是传统火车歌，1913年已有刊本，但卡特家族1929年以此题录制时署名A.P. Carter，贝兹版本多半承袭卡特一系，故本站按受保护处理，只作逐段大意。",
    "key_line_original": "I want to die for the engine I love",
    "key_line_zh": "我想为我所爱的机车而死",
    "listening_note_zh": "听叙事如何从赶路、警告、事故一路加速到临终告白；母亲一段在史实中并不存在，是民谣的情感装置。",
    "sources": [
      "https://en.wikipedia.org/wiki/Engine_One-Forty-Three",
      "https://www.wvencyclopedia.org/entries/2209",
      "https://www.shazam.com/album/712142981/joan-baez-vol-2"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "全线最快的列车沿C&O铁路飞驰，已经晚点，驶入车站接收严格的调度命令，紧迫感从一开始就拉满。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "乔治的母亲提着桶来叮嘱儿子小心驾驶：许多人因想赶回失去的时间而丧命；只要稳稳开车，就能准时到达。"
      },
      {
        "label_zh": "第三段",
        "meaning_zh": "列车冲上轨道撞上岩石，机车翻覆，乔治身受重伤、被火焰包围，却说自己生来就是要在C&O铁路上做司机而死。"
      },
      {
        "label_zh": "第四段",
        "meaning_zh": "医生劝他安静，或许还能活命；乔治拒绝，说宁愿自由地死去，为他所爱的143号机车而死。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "医生宣告无救，他将葬在孤坟之中；满脸是血的乔治最后念出圣诗《与主更亲近》，在信仰中告别。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam专辑页兜底）",
      "url": "https://www.shazam.com/album/712142981/joan-baez-vol-2",
      "provider": "Shazam (Apple)",
      "version": "Joan Baez专辑页（未找到可验证的单曲歌词直达页）",
      "language": "en",
      "notes": "已实际打开验证为Joan Baez, Vol. 2专辑页；单曲歌词请在Shazam/Apple Music应用内查看。上站时标注为专辑页兜底，不要标成歌词直达页。"
    }
  },
  "joan-baez-vol-2::Once I Knew a Pretty Girl": {
    "album": "Joan Baez, Vol. 2",
    "album_year": 1961,
    "title": "Once I Knew a Pretty Girl",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "被拒者的回信：青春美貌如绿树终将凋零",
    "interpretation_zh": "叙述者曾深爱一个姑娘，愿以心与手娶她；她却牵他到门口、抱住他说不要再来。半年后她写信求他回来，他回信拒绝：没有哪个年轻人会再去一个曾经进不去的地方。结尾把私人怨气升华为对所有恋人的警告——不要把感情寄托在绿树上，叶子会枯、根会烂，少女的美貌也会消逝。贝兹以女性声音唱男性叙述者，性别错位反而让这份报复式的清醒更耐人寻味。",
    "key_line_original": "Never place your affections on a green growing tree",
    "key_line_zh": "永远不要把感情寄托在一棵绿树上",
    "listening_note_zh": "每节末尾的重复句像回声；注意最后两节语气从叙事转为布道式的警告。",
    "sources": [
      "https://archive.org/stream/AmericanEnglishFolkSongs/AmericanEnglishFolkSongs_djvu.txt",
      "https://www.shazam.com/song/712143172/once-i-knew-a-pretty-girl"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "阿巴拉契亚传统歌，Cecil Sharp1918年《American-English Folk-Songs》中题作The Rejected Lover（被拒的恋人）。",
      "verse_selection_note_zh": "译文依据Sharp所收六节公版文本；贝兹版本词句略有现代调整，不声称逐字相同。",
      "source_url": "https://archive.org/stream/AmericanEnglishFolkSongs/AmericanEnglishFolkSongs_djvu.txt",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "O once I knew a pretty girl, and I loved her as my life",
              "zh": "啊，我曾经认识一个美丽的姑娘，我爱她如爱自己的生命"
            },
            {
              "original": "And I'd freely give my heart and hand to make her my wife",
              "zh": "我愿毫不犹豫献上心与手，娶她为妻"
            },
            {
              "original": "O to make her my wife",
              "zh": "啊，娶她为妻"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "She took me by the hand and she led me to the door",
              "zh": "她牵起我的手，把我领到门口"
            },
            {
              "original": "And she put her arms around me, saying: You can't come any more",
              "zh": "她抱住我说：你不能再来了"
            },
            {
              "original": "O you can't come any more",
              "zh": "啊，你不能再来了"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "And I'd not been gone but six months before she did complain",
              "zh": "我离开还不到六个月，她就开始诉苦"
            },
            {
              "original": "And she wrote me a letter, saying: O do come again",
              "zh": "她写信给我说：啊，请你回来吧"
            },
            {
              "original": "O do come again",
              "zh": "啊，请你回来吧"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "And I wrote her an answer, just for to let her know",
              "zh": "我回信给她，只为让她知道"
            },
            {
              "original": "That no young man would venture where he once could not go",
              "zh": "没有哪个年轻人会再去一个曾经进不去的地方"
            },
            {
              "original": "O he once could not go",
              "zh": "啊，曾经进不去的地方"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "Come all you true lovers, take warning by me",
              "zh": "所有真心相爱的人啊，以我为戒吧"
            },
            {
              "original": "And never place your affections on a green growing tree",
              "zh": "永远不要把感情寄托在一棵绿树上"
            },
            {
              "original": "O a green growing tree",
              "zh": "啊，一棵绿树上"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "For the leaves they will wither, and the roots they will decay",
              "zh": "因为叶子会枯萎，根也会腐烂"
            },
            {
              "original": "And the beauty of a fair maid will soon fade away",
              "zh": "美丽少女的容颜也会很快消逝"
            },
            {
              "original": "O will soon fade away",
              "zh": "啊，很快就会消逝"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-vol-2::Lonesome Road": {
    "album": "Joan Baez, Vol. 2",
    "album_year": 1961,
    "title": "Lonesome Road",
    "category": "D",
    "songwriters": [
      "Gene Austin",
      "Nathaniel Shilkret"
    ],
    "language": "en",
    "theme_zh": "孤寂之路：朋友散尽，只能与谎言同行",
    "interpretation_zh": "这首歌1927年由吉恩·奥斯汀作词、纳撒尼尔·希尔克雷特作曲，以非裔美国民歌的风格写成，并有更早的口传来源记载；专辑却标注为传统歌曲，署名冲突使它列入D类，本站按受保护处理。歌中人望着孤寂的长路，朋友都已离去，只剩自己与一个满口谎言的人同桌吃冷面包、咸肉汁，甚至宁愿从未出生。贝兹把这种苦涩唱得平静克制，反而更显绝望：路还得走下去，陪伴却已变成惩罚。",
    "key_line_original": "Look up and down that lonesome road",
    "key_line_zh": "望一望那条孤寂的长路",
    "listening_note_zh": "留意副歌式呼告与主歌的苦涩日常之间的对照；这不是远行歌，而是无路可走的歌。",
    "sources": [
      "https://en.wikipedia.org/wiki/The_Lonesome_Road",
      "https://americanhistory.si.edu/collections/object/nmah_1331152",
      "https://www.shazam.com/album/712142981/joan-baez-vol-2"
    ],
    "verse_sections": [
      {
        "label_zh": "开头",
        "meaning_zh": "歌者望着孤寂长路的上下两端：朋友们都已离去，只剩下你和我，必须走上这条路。"
      },
      {
        "label_zh": "中段",
        "meaning_zh": "他宁愿自己从未出生、或在婴儿时就死去，也不必坐在这里，与一个满口谎言的人一起吃冷面包和咸肉汁。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "孤寂之路的意象再次回来：没有朋友、没有退路，两个人只能继续同行，孤独因此加倍。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam专辑页兜底）",
      "url": "https://www.shazam.com/album/712142981/joan-baez-vol-2",
      "provider": "Shazam (Apple)",
      "version": "Joan Baez专辑页（未找到可验证的单曲歌词直达页）",
      "language": "en",
      "notes": "已实际打开验证为Joan Baez, Vol. 2专辑页；单曲歌词请在Shazam/Apple Music应用内查看。上站时标注为专辑页兜底，不要标成歌词直达页。注意不要误链同名其他歌曲。"
    }
  },
  "joan-baez-vol-2::Banks of the Ohio": {
    "album": "Joan Baez, Vol. 2",
    "album_year": 1961,
    "title": "Banks of the Ohio",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "俄亥俄河畔谋杀叙事歌：求婚被拒后的占有欲杀人",
    "interpretation_zh": "这是19世纪美国谋杀叙事歌，与Knoxville Girl一族相关。叙述者邀爱人到俄亥俄河畔散步谈婚事，被拒后拔刀相逼，把她拖下河岸溺死；回家路上才惊问自己做了什么。副歌反复恳求“只要说你属于我”，与暴行形成令人不安的对照：所谓爱不过是占有。贝兹与Greenbriar Boys的蓝草伴奏让旋律轻快明亮，歌词却阴冷，这种反差正是传统谋杀歌的典型魅力，也提醒听众不要浪漫化它。",
    "key_line_original": "Only say that you'll be mine",
    "key_line_zh": "只要说你会属于我",
    "listening_note_zh": "听副歌的甜美与主歌暴行之间的反差；贝兹版本叙述者性别与部分传统文本相反，属常见变体。",
    "sources": [
      "http://bluegrassmessengers.com/66-on-the-banks-of-the-ohio-.aspx",
      "https://www.classical-music.com/articles/banks-of-the-ohio-lyrics"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "19世纪谋杀叙事歌，作者不详，1927年已有录音；与On the Banks of the Ohio为同一首歌。",
      "verse_selection_note_zh": "译文依据北卡罗来纳民谣集所收传统文本A（男性叙述者）；贝兹演唱时性别多有对调、节次或有删减，不声称与录音逐节相同。",
      "source_url": "http://bluegrassmessengers.com/66-on-the-banks-of-the-ohio-.aspx",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "I asked my love to take a walk",
              "zh": "我邀我的爱人去散步"
            },
            {
              "original": "Just to be alone with me",
              "zh": "只为与我独处"
            },
            {
              "original": "And as we walked we'd have a talk",
              "zh": "我们边走边谈"
            },
            {
              "original": "About our wedding day to be",
              "zh": "谈我们将来的婚礼之日"
            }
          ]
        },
        {
          "heading_zh": "副歌",
          "lines": [
            {
              "original": "Only say that you'll be mine",
              "zh": "只要说你会属于我"
            },
            {
              "original": "Happy in my home you'll find",
              "zh": "你会在我家里得到幸福"
            },
            {
              "original": "Down beside where the waters flow",
              "zh": "就在流水之畔"
            },
            {
              "original": "On the banks of the Ohio",
              "zh": "在俄亥俄河的岸边"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "I asked your mother for you, dear",
              "zh": "亲爱的，我向你母亲求娶你"
            },
            {
              "original": "And she said you were too young",
              "zh": "她说你还太年轻"
            },
            {
              "original": "Only say that you'll be mine",
              "zh": "只要说你会属于我"
            },
            {
              "original": "Happy in my home you'll find",
              "zh": "你会在我家里得到幸福"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "I drew a knife across her breast",
              "zh": "我把刀横在她胸前"
            },
            {
              "original": "In my arms she dearly pressed",
              "zh": "她紧紧靠在我怀里"
            },
            {
              "original": "Crying, O please, don't murder me",
              "zh": "哭喊道：啊，求你别杀我"
            },
            {
              "original": "For I'm unprepared to die",
              "zh": "因为我还没有准备好面对死亡"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "I took her by her pale white hand",
              "zh": "我握住她苍白的手"
            },
            {
              "original": "Led her to the river bank",
              "zh": "把她带到河岸边"
            },
            {
              "original": "There threw her in to drown",
              "zh": "在那里把她扔进水里溺死"
            },
            {
              "original": "Stood and watched her float on down",
              "zh": "站着看她顺流漂去"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "Goin' home between twelve and one",
              "zh": "午夜十二点到一点之间我往家走"
            },
            {
              "original": "Thinking of the deed I'd done",
              "zh": "想着我所做下的事"
            },
            {
              "original": "I murdered the only girl I love",
              "zh": "我谋杀了唯一爱着的姑娘"
            },
            {
              "original": "Because she would not marry me",
              "zh": "因为她不肯嫁给我"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-vol-2::Pal of Mine": {
    "album": "Joan Baez, Vol. 2",
    "album_year": 1961,
    "title": "Pal of Mine",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "小伙伴之歌：明知她爱别人，仍至死不渝",
    "interpretation_zh": "这首歌以灵歌《When the World's on Fire》的曲调填词，卡特家族1928年录制后广为流传，贝兹与Greenbriar Boys以蓝草风格重唱。歌者明知心上人心里爱着别人，仍夜夜难眠、白日相随，最后只求棺木、寿衣与坟墓，死后请她亲吻那曾背叛的嘴唇。“Pal”（伙伴）这个称呼把恋人降格为朋友，既亲昵又卑微，道尽单恋者的自知之明。旋律后来被伍迪·格思里借去写《This Land Is Your Land》，听时别有一番趣味。",
    "key_line_original": "How I love you none can tell",
    "key_line_zh": "我多么爱你，无人能说清",
    "listening_note_zh": "注意班卓与和声带来的明亮感如何与歌词的绝望对照；也可对照《This Land Is Your Land》的旋律源头。",
    "sources": [
      "https://mudcat.org/thread.cfm?threadid=116137&messages=395&page=4&desc=yes",
      "https://www.shazam.com/album/712142981/joan-baez-vol-2"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统歌词配灵歌曲调，卡特家族1928年以Little Darlin', Pal of Mine录制；A.P. Carter的作者主张与传统来源并存，本站按任务分类作公版处理并注明不确定。",
      "verse_selection_note_zh": "译文依据1928年前后流传的传统文本，副歌在每节后重复；贝兹版本重复次数或有不同。",
      "source_url": "https://mudcat.org/thread.cfm?threadid=116137&messages=395&page=4&desc=yes",
      "sections": [
        {
          "heading_zh": "副歌",
          "lines": [
            {
              "original": "My little darling, oh, how I love you",
              "zh": "我的小宝贝，啊，我多么爱你"
            },
            {
              "original": "How I love you none can tell",
              "zh": "我多么爱你，无人能说清"
            },
            {
              "original": "In your heart you love another",
              "zh": "你心里爱着另一个人"
            },
            {
              "original": "Little darling pal of mine",
              "zh": "我亲爱的小伙伴"
            }
          ]
        },
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Many a night while you lay sleeping",
              "zh": "许多夜里，当你安睡"
            },
            {
              "original": "Dreaming of your rambler's life",
              "zh": "梦见你漂泊的生活"
            },
            {
              "original": "Lay a poor boy brokenhearted",
              "zh": "一个可怜的男孩心碎地躺着"
            },
            {
              "original": "Listening to the wind outside",
              "zh": "听着屋外的风声"
            }
          ]
        },
        {
          "heading_zh": "副歌再现",
          "lines": [
            {
              "original": "My little darling, oh, how I love you",
              "zh": "我的小宝贝，啊，我多么爱你"
            },
            {
              "original": "How I love you none can tell",
              "zh": "我多么爱你，无人能说清"
            },
            {
              "original": "In your heart you love another",
              "zh": "你心里爱着另一个人"
            },
            {
              "original": "Little darling pal of mine",
              "zh": "我亲爱的小伙伴"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Many a day with you I've rambled",
              "zh": "许多日子我与你一同漫游"
            },
            {
              "original": "Countless hours with you I've spent",
              "zh": "与你共度了无数时光"
            },
            {
              "original": "Thought I had your heart forever",
              "zh": "以为我永远拥有你的心"
            },
            {
              "original": "But I found it only lent",
              "zh": "却发现那只是借来的"
            }
          ]
        },
        {
          "heading_zh": "副歌再现",
          "lines": [
            {
              "original": "My little darling, oh, how I love you",
              "zh": "我的小宝贝，啊，我多么爱你"
            },
            {
              "original": "How I love you none can tell",
              "zh": "我多么爱你，无人能说清"
            },
            {
              "original": "In your heart you love another",
              "zh": "你心里爱着另一个人"
            },
            {
              "original": "Little darling pal of mine",
              "zh": "我亲爱的小伙伴"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "There is just three things I wish for",
              "zh": "我只盼望三样东西"
            },
            {
              "original": "That's a casket, shroud, and grave",
              "zh": "那就是棺木、寿衣和坟墓"
            },
            {
              "original": "When I'm dead, don't weep for me",
              "zh": "我死后，不要为我哭泣"
            },
            {
              "original": "Just kiss those lips that you betrayed",
              "zh": "只要亲吻那曾背叛的嘴唇"
            }
          ]
        },
        {
          "heading_zh": "结尾副歌",
          "lines": [
            {
              "original": "My little darling, oh, how I love you",
              "zh": "我的小宝贝，啊，我多么爱你"
            },
            {
              "original": "How I love you none can tell",
              "zh": "我多么爱你，无人能说清"
            },
            {
              "original": "In your heart you love another",
              "zh": "你心里爱着另一个人"
            },
            {
              "original": "Little darling pal of mine",
              "zh": "我亲爱的小伙伴"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-vol-2::Barbara Allen": {
    "album": "Joan Baez, Vol. 2",
    "album_year": 1961,
    "title": "Barbara Allen",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "无情的芭芭拉·艾伦：迟到的悔恨与玫瑰荆棘",
    "interpretation_zh": "这是英语世界最著名的传统民谣之一，Child第84号，1666年佩皮斯日记已提及。青年威廉因爱芭芭拉·艾伦病危，她迟迟来到床边，只说一句“年轻人，我想你快死了”；他转脸向墙、含恨而终。丧钟声里她悔恨交加，请母亲铺好窄床，次日随他而去。两人坟上长出红玫瑰与荆棘，在教堂尖塔上缠成真爱结。贝兹四分多钟的演唱不煽情，冷静叙述反而让这份迟到的爱更痛。",
    "key_line_original": "Young man, I think you're dying",
    "key_line_zh": "年轻人，我想你快要死了",
    "listening_note_zh": "注意叙事的冷静与节制：没有哭喊，悔恨全在丧钟与玫瑰荆棘的意象里完成。",
    "sources": [
      "https://www.contemplator.com/child/brballen.html",
      "https://archive.sacred-texts.com/neu/eng/child/ch084.htm"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "Child民谣第84号，英格兰与苏格兰均有源流，版本数以百计，男主角名字与地名随版本变化。",
      "verse_selection_note_zh": "译文依据流传较广的九节传统文本（Scarlet Town一系）；贝兹版本节次或有增减，不声称逐节相同。",
      "source_url": "https://www.contemplator.com/child/brballen.html",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "In Scarlet town where I was born",
              "zh": "在我出生的斯卡利特镇"
            },
            {
              "original": "There was a fair maid dwellin'",
              "zh": "住着一位美丽的姑娘"
            },
            {
              "original": "Made every youth cry Well-a-day",
              "zh": "令每个青年都叹息：唉！"
            },
            {
              "original": "Her name was Barb'ra Allen",
              "zh": "她的名字叫芭芭拉·艾伦"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "All in the merry month of May",
              "zh": "在欢乐的五月里"
            },
            {
              "original": "When green buds they were swellin'",
              "zh": "当绿芽正在膨胀"
            },
            {
              "original": "Young Willie Grove on his death-bed lay",
              "zh": "年轻的威利·格罗夫躺在临终的床上"
            },
            {
              "original": "For love of Barb'ra Allen",
              "zh": "因为他爱芭芭拉·艾伦"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "He sent his servant to her door",
              "zh": "他派仆人到她门前"
            },
            {
              "original": "To the town where he was dwellin'",
              "zh": "到他所住的镇上"
            },
            {
              "original": "Haste ye come, to my master's call",
              "zh": "快来吧，应我主人的召唤"
            },
            {
              "original": "If your name be Barb'ra Allen",
              "zh": "如果你名叫芭芭拉·艾伦"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "So slowly, slowly got she up",
              "zh": "她慢慢地、慢慢地起身"
            },
            {
              "original": "And slowly she drew nigh him",
              "zh": "慢慢地走近他"
            },
            {
              "original": "And all she said when there she came",
              "zh": "她到了那里，只说了一句"
            },
            {
              "original": "Young man, I think you're dying!",
              "zh": "年轻人，我想你快要死了！"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "He turned his face unto the wall",
              "zh": "他把脸转向墙壁"
            },
            {
              "original": "And death was drawing nigh him",
              "zh": "死亡正向他逼近"
            },
            {
              "original": "Good bye, good bye to dear friends all",
              "zh": "再见了，再见了，我亲爱的朋友们"
            },
            {
              "original": "Be kind to Barb'ra Allen",
              "zh": "请善待芭芭拉·艾伦"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "When he was dead and laid in grave",
              "zh": "当他死去、被葬入坟墓"
            },
            {
              "original": "She heard the death bell knelling",
              "zh": "她听见丧钟敲响"
            },
            {
              "original": "And every note did seem to say",
              "zh": "每一声钟响似乎都在说"
            },
            {
              "original": "Oh, cruel Barb'ra Allen",
              "zh": "啊，残忍的芭芭拉·艾伦"
            }
          ]
        },
        {
          "heading_zh": "第七节",
          "lines": [
            {
              "original": "Oh mother, mother, make my bed",
              "zh": "啊母亲，母亲，为我铺床吧"
            },
            {
              "original": "Make it soft and narrow",
              "zh": "铺得柔软而狭窄"
            },
            {
              "original": "Sweet William died for love of me",
              "zh": "亲爱的威廉因爱我而死"
            },
            {
              "original": "And I shall die of sorrow",
              "zh": "而我将因悲伤而死"
            }
          ]
        },
        {
          "heading_zh": "第八节",
          "lines": [
            {
              "original": "They buried her in the old churchyard",
              "zh": "他们把她葬在旧教堂墓地"
            },
            {
              "original": "Sweet William's grave was nigh hers",
              "zh": "亲爱的威廉的坟就在她旁边"
            },
            {
              "original": "And from his grave grew a red, red rose",
              "zh": "他的坟上长出一朵红红的玫瑰"
            },
            {
              "original": "From hers a cruel briar",
              "zh": "她的坟上长出一丛残忍的荆棘"
            }
          ]
        },
        {
          "heading_zh": "第九节",
          "lines": [
            {
              "original": "They grew and grew up the old church spire",
              "zh": "它们沿着旧教堂尖塔生长、生长"
            },
            {
              "original": "Until they could grow no higher",
              "zh": "直到再也长不高"
            },
            {
              "original": "And there they twined, in a true love knot",
              "zh": "在那里它们缠绕成一个真爱结"
            },
            {
              "original": "The red, red rose and the briar",
              "zh": "红红的玫瑰与荆棘"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-vol-2::The Cherry Tree Carol": {
    "album": "Joan Baez, Vol. 2",
    "album_year": 1961,
    "title": "The Cherry Tree Carol",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "樱桃树颂歌：民间福音里的神迹与预言",
    "interpretation_zh": "这是Child民谣第54号，源于伪经《伪马太福音》的民间传说。玛利亚怀孕时想吃樱桃，约瑟刻薄地让她找使她怀孕的人去摘；腹中婴儿开口，樱桃树应声弯到母亲手边。随后天使宣告君王将在牛棚诞生，幼子又预言自己的死亡与复活。民间信仰把神圣叙事讲得天真质朴：神迹不是为了炫耀，而是为一位想吃樱桃的母亲弯腰。贝兹清澈的演唱让这份质朴愈发动人。",
    "key_line_original": "Bow down, good cherry-tree",
    "key_line_zh": "好樱桃树，弯下身来",
    "listening_note_zh": "注意故事从家庭口角到神迹再到受难预言的转折；这是民间口传的福音，与正典叙事不同。",
    "sources": [
      "http://bluegrassmessengers.com/the-cherry-tree-carol---husk-1884-child-b-a.aspx",
      "https://www.ibiblio.org/jimmy/folkden-wp/?p=7865"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "Child民谣第54号，故事源于伪经传说，英格兰宽幅歌谣（broadside）广为流传，版本众多。",
      "verse_selection_note_zh": "译文依据Child所收B版（Husk《Songs of the Nativity》1884）十八节；贝兹录音时长较短，很可能有所删节，不声称逐节相同。",
      "source_url": "http://bluegrassmessengers.com/the-cherry-tree-carol---husk-1884-child-b-a.aspx",
      "sections": [
        {
          "heading_zh": "第1节",
          "lines": [
            {
              "original": "Joseph was an old man, and an old man was he",
              "zh": "约瑟是个老人，他确实是个老人"
            },
            {
              "original": "And he married Mary, the Queen of Galilee",
              "zh": "他娶了玛利亚，加利利的女王"
            }
          ]
        },
        {
          "heading_zh": "第2节",
          "lines": [
            {
              "original": "When Joseph was married, and Mary home had brought",
              "zh": "约瑟成婚后，把玛利亚带回家"
            },
            {
              "original": "Mary proved with child, and Joseph knew it not",
              "zh": "玛利亚怀了孕，约瑟却不知道"
            }
          ]
        },
        {
          "heading_zh": "第3节",
          "lines": [
            {
              "original": "Joseph and Mary walked through a garden gay",
              "zh": "约瑟和玛利亚走过一座美丽的花园"
            },
            {
              "original": "Where the cherries they grew upon every tree",
              "zh": "那里每棵树上都结着樱桃"
            }
          ]
        },
        {
          "heading_zh": "第4节",
          "lines": [
            {
              "original": "O then bespoke Mary, with words both meek and mild",
              "zh": "啊，这时玛利亚开口，言语温顺柔和"
            },
            {
              "original": "O gather me cherries, Joseph, they run so in my mind",
              "zh": "啊，约瑟，为我摘些樱桃吧，我心里一直想着它们"
            }
          ]
        },
        {
          "heading_zh": "第5节",
          "lines": [
            {
              "original": "And then replied Joseph, with words so unkind",
              "zh": "约瑟回答，言语那样刻薄"
            },
            {
              "original": "Let him gather thee cherries that got thee with child",
              "zh": "让那个使你怀孕的人为你摘樱桃吧"
            }
          ]
        },
        {
          "heading_zh": "第6节",
          "lines": [
            {
              "original": "O then bespoke our Saviour, all in his mother's womb",
              "zh": "啊，这时我们的救主在母腹中开口"
            },
            {
              "original": "Bow down, good cherry-tree, to my mother's hand",
              "zh": "好樱桃树，弯下身来，到我母亲手边"
            }
          ]
        },
        {
          "heading_zh": "第7节",
          "lines": [
            {
              "original": "The uppermost sprig bowed down to Mary's knee",
              "zh": "最高的枝条弯到玛利亚膝边"
            },
            {
              "original": "Thus you may see, Joseph, these cherries are for me",
              "zh": "约瑟，你看，这些樱桃是给我的"
            }
          ]
        },
        {
          "heading_zh": "第8节",
          "lines": [
            {
              "original": "O eat your cherries, Mary, O eat your cherries now",
              "zh": "啊，吃你的樱桃吧，玛利亚，现在就吃吧"
            },
            {
              "original": "O eat your cherries, Mary, that grow upon the bough",
              "zh": "啊，吃你的樱桃吧，玛利亚，那长在枝头的樱桃"
            }
          ]
        },
        {
          "heading_zh": "第9节",
          "lines": [
            {
              "original": "As Joseph was a walking, he heard an angel sing",
              "zh": "约瑟走着走着，听见天使歌唱"
            },
            {
              "original": "This night shall be born our heavenly king",
              "zh": "今夜，我们天上的君王将要诞生"
            }
          ]
        },
        {
          "heading_zh": "第10节",
          "lines": [
            {
              "original": "He neither shall be born in housen nor in hall",
              "zh": "他不会生在房屋里，也不会生在大厅里"
            },
            {
              "original": "Nor in the place of Paradise, but in an ox's stall",
              "zh": "不在乐园之地，而在牛棚里"
            }
          ]
        },
        {
          "heading_zh": "第11节",
          "lines": [
            {
              "original": "He neither shall be clothed in purple nor in pall",
              "zh": "他不会穿紫袍，也不会裹华美的布"
            },
            {
              "original": "But all in fair linen, as were babies all",
              "zh": "只穿洁净的细麻布，像所有婴儿一样"
            }
          ]
        },
        {
          "heading_zh": "第12节",
          "lines": [
            {
              "original": "He neither shall be rocked in silver nor in gold",
              "zh": "他不会在银摇篮或金摇篮里摇晃"
            },
            {
              "original": "But in a wooden cradle, that rocks on the mould",
              "zh": "而在木摇篮里，在泥土上摇晃"
            }
          ]
        },
        {
          "heading_zh": "第13节",
          "lines": [
            {
              "original": "He neither shall be christened in white wine nor red",
              "zh": "他不会用白葡萄酒或红葡萄酒受洗"
            },
            {
              "original": "But with fair spring water, with which we were christened",
              "zh": "而用洁净的泉水，就是我们受洗用的水"
            }
          ]
        },
        {
          "heading_zh": "第14节",
          "lines": [
            {
              "original": "Then Mary took her young son, and set him on her knee",
              "zh": "然后玛利亚抱起幼子，让他坐在膝上"
            },
            {
              "original": "I pray thee now, dear child, tell how this world shall be",
              "zh": "亲爱的孩子，我求你告诉我，这世界将如何"
            }
          ]
        },
        {
          "heading_zh": "第15节",
          "lines": [
            {
              "original": "O I shall be as dead, mother, as the stones in the wall",
              "zh": "啊母亲，我将如墙里的石头一样死去"
            },
            {
              "original": "O the stones in the street, mother, shall mourn for me all",
              "zh": "啊母亲，街上的石头都将为我哀悼"
            }
          ]
        },
        {
          "heading_zh": "第16节",
          "lines": [
            {
              "original": "And upon a Wednesday my vow I will make",
              "zh": "在星期三，我将立下誓愿"
            },
            {
              "original": "And upon Good Friday my death I will take",
              "zh": "在受难日，我将赴死"
            }
          ]
        },
        {
          "heading_zh": "第17节",
          "lines": [
            {
              "original": "Upon Easter-day, mother, my rising shall be",
              "zh": "母亲，在复活节，我将复活"
            },
            {
              "original": "O the sun and the moon shall uprise with me",
              "zh": "啊，太阳和月亮将与我一同升起"
            }
          ]
        },
        {
          "heading_zh": "第18节",
          "lines": [
            {
              "original": "The people shall rejoice, and the birds they shall sing",
              "zh": "人们将欢欣，鸟儿将歌唱"
            },
            {
              "original": "To see the uprising of the heavenly king",
              "zh": "看见天上君王的复活"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-vol-2::Old Blue": {
    "album": "Joan Baez, Vol. 2",
    "album_year": 1961,
    "title": "Old Blue",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "老猎犬布鲁：人与狗的深情与天堂重逢",
    "interpretation_zh": "这是美国南方流传的猎犬歌，19世纪密西西比河流域一带已有传唱。主人讲述老布鲁如何把负鼠赶上柿子树、如何吠叫报信，病死后以银锹挖墓、金链下葬，最后许愿到了天堂第一件事就是吹号唤布鲁。歌词朴素甚至滑稽，情感却真挚：对靠打猎谋生的人家，狗是伙伴也是家人。贝兹唱得轻快亲切，让这首小歌在满是悲剧的专辑里成为难得的暖意。",
    "key_line_original": "I had a little dog and his name was Blue",
    "key_line_zh": "我有一只小狗，它的名字叫布鲁",
    "listening_note_zh": "听每节后“Old Blue”的呼唤如何从夸耀变成悼念；负鼠与柿子树的细节是南方乡村生活的写照。",
    "sources": [
      "https://digitalcollections.uark.edu/digital/collection/OzarkFolkSong/id/903/",
      "https://balladofamerica.org/old-blue/"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "美国传统猎犬歌，奥扎克等地民歌采集均有记录，版本众多，副歌形式各异。",
      "verse_selection_note_zh": "译文依据阿肯色大学奥扎克民歌收藏1954年采集文本九节；贝兹版本节次与副歌形式可能不同。",
      "source_url": "https://digitalcollections.uark.edu/digital/collection/OzarkFolkSong/id/903/",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "I had a little dog and his name was Blue",
              "zh": "我有一只小狗，它的名字叫布鲁"
            },
            {
              "original": "I want to tell you what Blue could do",
              "zh": "我想告诉你布鲁有多能干"
            },
            {
              "original": "Old Blue, Old Blue",
              "zh": "老布鲁，老布鲁"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Every night just about dark",
              "zh": "每天夜里，天刚黑时"
            },
            {
              "original": "You'll hear Old Blue begin to bark",
              "zh": "你就会听见老布鲁开始吠叫"
            },
            {
              "original": "Old Blue, Old Blue",
              "zh": "老布鲁，老布鲁"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "I lights my lantern and goes to see",
              "zh": "我点起灯笼去查看"
            },
            {
              "original": "He's got a possum up a 'simmon tree",
              "zh": "它把一只负鼠赶上了柿子树"
            },
            {
              "original": "Old Blue, Old Blue",
              "zh": "老布鲁，老布鲁"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "I climbs right up and I fotch him down",
              "zh": "我爬上树把负鼠抓下来"
            },
            {
              "original": "I takes him home and bakes him brown",
              "zh": "带回家烤得焦黄"
            },
            {
              "original": "Old Blue, Old Blue",
              "zh": "老布鲁，老布鲁"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "Early one morning Old Blue took sick",
              "zh": "一天清晨，老布鲁病了"
            },
            {
              "original": "I sent for the doctor to come right quick",
              "zh": "我派人请医生快来"
            },
            {
              "original": "Old Blue, Old Blue",
              "zh": "老布鲁，老布鲁"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "When the doctor come he come on a run",
              "zh": "医生来时一路奔跑"
            },
            {
              "original": "He say, Old Blue, your huntin's done",
              "zh": "他说：老布鲁，你的打猎生涯结束了"
            },
            {
              "original": "Old Blue, Old Blue",
              "zh": "老布鲁，老布鲁"
            }
          ]
        },
        {
          "heading_zh": "第七节",
          "lines": [
            {
              "original": "When Old Blue died he died so hard",
              "zh": "老布鲁死时，死得那样痛苦"
            },
            {
              "original": "He dug little holes all over the yard",
              "zh": "它在院子里刨出许多小坑"
            },
            {
              "original": "Old Blue, Old Blue",
              "zh": "老布鲁，老布鲁"
            }
          ]
        },
        {
          "heading_zh": "第八节",
          "lines": [
            {
              "original": "I dug his grave with a silver spade",
              "zh": "我用银锹为它挖墓"
            },
            {
              "original": "And let him down with a golden chain",
              "zh": "用金链把它放下去"
            },
            {
              "original": "Old Blue, Old Blue",
              "zh": "老布鲁，老布鲁"
            }
          ]
        },
        {
          "heading_zh": "第九节",
          "lines": [
            {
              "original": "I'll clasp my heart and I'll cross my hands",
              "zh": "我将双手交握、按住心口"
            },
            {
              "original": "And pray to meet Blue in the Promised Land",
              "zh": "祈祷在应许之地与布鲁重逢"
            },
            {
              "original": "Old Blue, Old Blue",
              "zh": "老布鲁，老布鲁"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-vol-2::Railroad Boy": {
    "album": "Joan Baez, Vol. 2",
    "album_year": 1961,
    "title": "Railroad Boy",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "被抛弃的姑娘：遗书、雪白鸽子与为爱而死",
    "interpretation_zh": "这首歌源于英美传统叙事歌《The Butcher's Boy》（屠夫的儿子），贝兹沿用Buell Kazee的文本，把男主角换成铁路少年。姑娘被恋人抛弃——他另有更富有的新欢——上楼写下遗书后自缢，父亲发现时只剩一封信：请把墓挖得宽而深，头脚立大理石碑，胸前放一只雪白鸽子，告诉世界她为爱而死。叙事冷峻克制，没有控诉，只有遗愿；贝兹的演唱让这份克制成为全专辑最令人心碎的时刻之一。",
    "key_line_original": "To tell the world that I died of love",
    "key_line_zh": "告诉世界，我为爱而死",
    "listening_note_zh": "注意视角在姑娘、母亲、父亲之间的转换，以及遗书一段的平静语气；主题沉重，请量力聆听。",
    "sources": [
      "https://en.wikipedia.org/wiki/The_Butcher%27s_Boy_(folk_song)",
      "http://bluegrassmessengers.com/butchers-boy--jane-goon-oh-1915-jaf-eddy-a.aspx"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "源于《The Butcher's Boy》一系，约1860年美国宽幅歌谣已有近乎相同的文本；贝兹题作Railroad Boy，男主角身份随版本变化。",
      "verse_selection_note_zh": "译文依据1916年《Journal of American Folklore》所刊传统文本八节（屠夫版）；贝兹铁路版节次较少、个别词句不同，不声称逐节相同。",
      "source_url": "http://bluegrassmessengers.com/butchers-boy--jane-goon-oh-1915-jaf-eddy-a.aspx",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "New Jersey city where I did dwell",
              "zh": "我住在新泽西城"
            },
            {
              "original": "A butcher's boy I loved so well",
              "zh": "我深爱一个屠夫的儿子"
            },
            {
              "original": "He courted me my heart away",
              "zh": "他追求我，夺走了我的心"
            },
            {
              "original": "And then with me he would not stay",
              "zh": "然后却不肯与我相守"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "There is a man in this same town",
              "zh": "在这同一座城里有个人"
            },
            {
              "original": "Where my love goes and sits him down",
              "zh": "我的爱人去他那里坐下"
            },
            {
              "original": "And there he takes strange girls on his knee",
              "zh": "在那里他让陌生的姑娘坐在膝上"
            },
            {
              "original": "And tells to them what he did to me",
              "zh": "把他对我做过的事告诉她们"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "It's grief and pain to tell you why",
              "zh": "说出原因令人悲痛"
            },
            {
              "original": "Because they had more gold than I",
              "zh": "因为她们比我有更多的金子"
            },
            {
              "original": "But in time of need she will be as poor as I",
              "zh": "但到了困窘之时，她也会和我一样贫穷"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "I went upstairs to make my bed",
              "zh": "我上楼去铺床"
            },
            {
              "original": "And nothing to my mother said",
              "zh": "什么也没对母亲说"
            },
            {
              "original": "My mother she came up to me",
              "zh": "母亲上楼来到我身边"
            },
            {
              "original": "Oh, what's the matter, my daughter dear?",
              "zh": "啊，怎么了，我亲爱的女儿？"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "O mother dear, it's grief and pain and sorrow, woe",
              "zh": "啊亲爱的母亲，是悲伤、痛苦与哀愁"
            },
            {
              "original": "Go get me a chair to sit me on",
              "zh": "去给我拿把椅子让我坐下"
            },
            {
              "original": "A pen and ink to write it down",
              "zh": "拿笔和墨水让我写下来"
            },
            {
              "original": "And every line she dropped a tear",
              "zh": "她每写一行就落一滴泪"
            },
            {
              "original": "Calling home her Willie dear",
              "zh": "呼唤她亲爱的威利回家"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "And when her father he came home",
              "zh": "当她父亲回到家"
            },
            {
              "original": "He says: Where's my daughter gone?",
              "zh": "他说：我的女儿去哪了？"
            },
            {
              "original": "He went upstairs, the door he broke",
              "zh": "他上楼去，撞开了门"
            },
            {
              "original": "And there she hung upon a rope",
              "zh": "她就吊在绳索上"
            }
          ]
        },
        {
          "heading_zh": "第七节",
          "lines": [
            {
              "original": "He took his knife and cut her down",
              "zh": "他拿刀把她放下来"
            },
            {
              "original": "And in her breast these words he found",
              "zh": "在她胸前发现这些话"
            },
            {
              "original": "Oh! what a silly maid was I",
              "zh": "啊！我是个多么愚蠢的姑娘"
            },
            {
              "original": "To hang myself for a butcher's boy!",
              "zh": "为一个屠夫的儿子上吊自尽！"
            }
          ]
        },
        {
          "heading_zh": "第八节",
          "lines": [
            {
              "original": "Go dig my grave both wide and deep",
              "zh": "去把我的墓挖得宽而深"
            },
            {
              "original": "Place marble stone at my head and feet",
              "zh": "在我的头和脚边立大理石碑"
            },
            {
              "original": "And on my breast a turtle dove",
              "zh": "在我胸前放一只斑鸠"
            },
            {
              "original": "To show this world that I died for love",
              "zh": "向世界表明，我为爱而死"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-vol-2::Plaisir d'Amour": {
    "album": "Joan Baez, Vol. 2",
    "album_year": 1961,
    "title": "Plaisir d'Amour",
    "category": "A",
    "songwriters": [
      "Jean-Paul-Égide Martini",
      "Jean-Pierre Claris de Florian"
    ],
    "language": "fr",
    "theme_zh": "法语浪漫曲：爱的欢愉只一瞬，爱的悲伤却一生",
    "interpretation_zh": "这首1784年的法语浪漫曲，词出自弗洛里安的小说《塞莱斯蒂娜》，马蒂尼谱曲，原题《牧羊人的浪漫曲》。歌者为负心的西尔维抛弃一切，她却另觅新欢；她曾以溪水为誓说永远爱他，如今水仍流淌，人却已变。副歌一句成为千古名言：爱的欢愉只持续一瞬，爱的悲伤却持续一生。贝兹以法语演唱收尾全辑，旋律后来被借用于流行歌《Can't Help Falling in Love》，听时可留意这条跨越两个世纪的旋律血脉。",
    "key_line_original": "Plaisir d'amour ne dure qu'un moment",
    "key_line_zh": "爱的欢愉只持续一瞬",
    "listening_note_zh": "这是全辑唯一的法语歌；听副歌两次回来时语气的变化，并对照后来流行版本的同一旋律。",
    "sources": [
      "https://fr.wikipedia.org/wiki/Plaisir_d%27amour"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "1784年作品，词作者弗洛里安（1755–1794），曲作者马蒂尼（1741–1816），公有领域。",
      "verse_selection_note_zh": "译文依据通行的法语公版文本两节加副歌；个别版本人称（我/你）有异文。",
      "source_url": "https://fr.wikipedia.org/wiki/Plaisir_d%27amour",
      "sections": [
        {
          "heading_zh": "副歌",
          "lines": [
            {
              "original": "Plaisir d'amour ne dure qu'un moment",
              "zh": "爱的欢愉只持续一瞬"
            },
            {
              "original": "Chagrin d'amour dure toute la vie",
              "zh": "爱的悲伤却持续一生"
            }
          ]
        },
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "J'ai tout quitté pour l'ingrate Sylvie",
              "zh": "我为负心的西尔维抛弃了一切"
            },
            {
              "original": "Elle me quitte et prend un autre amant",
              "zh": "她离开我，另觅新欢"
            }
          ]
        },
        {
          "heading_zh": "副歌再现",
          "lines": [
            {
              "original": "Plaisir d'amour ne dure qu'un moment",
              "zh": "爱的欢愉只持续一瞬"
            },
            {
              "original": "Chagrin d'amour dure toute la vie",
              "zh": "爱的悲伤却持续一生"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Tant que cette eau coulera doucement",
              "zh": "只要这水还静静流淌"
            },
            {
              "original": "Vers ce ruisseau qui borde la prairie",
              "zh": "流向草地边的那条小溪"
            },
            {
              "original": "Je t'aimerai, me répétait Sylvie",
              "zh": "我会爱你，西尔维曾反复对我说"
            },
            {
              "original": "L'eau coule encore, elle a changé pourtant",
              "zh": "水仍在流淌，她却已经变了心"
            }
          ]
        },
        {
          "heading_zh": "结尾副歌",
          "lines": [
            {
              "original": "Plaisir d'amour ne dure qu'un moment",
              "zh": "爱的欢愉只持续一瞬"
            },
            {
              "original": "Chagrin d'amour dure toute la vie",
              "zh": "爱的悲伤却持续一生"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-5::There but for Fortune": {
    "album": "Joan Baez/5",
    "album_year": 1964,
    "title": "There but for Fortune",
    "category": "C",
    "songwriters": [
      "Phil Ochs"
    ],
    "language": "en",
    "theme_zh": "命运与同情：若非际遇不同，你我也可能落到同样境地",
    "interpretation_zh": "Phil Ochs写于1963年前后的这首歌，是贝兹早期最著名的当代作品之一，单曲曾进入美国与英国榜单。它不用说教口吻，而是逐一请听者看监狱、流浪者、醉汉与战火废墟，再把判断收回到一句谦卑的自省：人与人的差别常常只隔着一层运气。贝兹清亮而克制的演唱，让同情不流于怜悯，而成为对自身位置的清醒认识，也为整张专辑定下基调。",
    "key_line_original": "There, but for fortune, go you or I",
    "key_line_zh": "若不是命运眷顾，落到那地步的便是你或我",
    "listening_note_zh": "注意每段结尾同一句的回落，最后一段由“你或我”变成“你和我”，视野从个人扩大到整个国家。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez/5",
      "https://www.shazam.com/song/713902219/there-but-for-fortune"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "歌者请人去看监狱与牢房，看那个生命已经枯萎的囚犯；她说自己能举出许多理由说明，换作命运稍有不同，站在那里的可能就是你我。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "画面转到小巷与火车旁，流浪者在雨中露宿。贫困不再是抽象概念，而是一个具体的人；歌者再次提醒，安全与体面并不全靠个人努力得来。"
      },
      {
        "label_zh": "第三段",
        "meaning_zh": "地板上的威士忌污渍与踉跄走出酒馆的醉汉，成为第三个例子。成瘾与堕落被写得平静，没有猎奇，也没有居高临下的责备。"
      },
      {
        "label_zh": "第四段",
        "meaning_zh": "最后她把目光投向遭受轰炸的国家与曾经高耸建筑的废墟，称呼对象也从年轻人变成年轻的土地：战争的受害者同样可能是我们。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Joan Baez版）",
      "url": "https://www.shazam.com/song/713902219/there-but-for-fortune",
      "provider": "Shazam (Apple)",
      "version": "Joan Baez版（页面标注收录于The First 10 Years）",
      "language": "en",
      "notes": "已实际打开验证标题、演唱者、作者与完整歌词。"
    }
  },
  "joan-baez-5::Stewball": {
    "album": "Joan Baez/5",
    "album_year": 1964,
    "title": "Stewball",
    "category": "D",
    "songwriters": [
      "Traditional",
      "Ralph Rinzler",
      "Bob Yellin",
      "John Herald"
    ],
    "language": "en",
    "theme_zh": "赛马叙事歌：不被看好的马赢下比赛，赌徒追悔莫及",
    "interpretation_zh": "Stewball源于18世纪英国赛马Skewball的叙事歌传统，美国版本经Woody Guthrie、Greenbriar Boys等流传，专辑署名Greenbriar Boys成员，现代编配权利未清，故按受保护处理。贝兹版视角与Peter, Paul and Mary版不同：叙述者更像亲自骑过这匹马、劝赌徒下注的人。歌曲表面写赛马与赌博，内里是对忠诚、眼光与错失机会的民间式感叹。",
    "key_line_original": "But you never will lose, boys, on my noble Stewball",
    "key_line_zh": "但小伙子们，押在我高贵的Stewball身上，你们绝不会输",
    "listening_note_zh": "听她如何用明快的节奏讲故事；后段转调时，比赛结果与灰母马的命运同时揭晓，情绪由兴奋转为惋惜。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez/5",
      "https://en.wikipedia.org/wiki/Stewball"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "歌者介绍Stewball：一匹抬头挺胸的好马，额前鬃毛细如丝线，银色与金色的装具显示它非同寻常，鞍具的价值更难以估量。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "她说自己曾骑它走遍英格兰与西班牙，从未输过、总是获胜，于是劝各地的赌徒不要把钱押在那匹小灰母马身上。"
      },
      {
        "label_zh": "第三段",
        "meaning_zh": "她预言灰母马很可能失蹄跌倒，而押Stewball的人不会输。重复的劝告像赛场边老手的耳语，带着十足把握。"
      },
      {
        "label_zh": "中段",
        "meaning_zh": "赛场挤满人群，投注却一边倒地压在灰母马身上。猫头鹰鸣叫、斑鸠哀鸣，远离家乡的穷小子意识到自己押错了对象。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "比赛过半，灰母马果然跌倒，Stewball昂首走在所有马前面。灰母马虽有一颗金子般的心，却倒在内场，只剩故事被人传唱。"
      }
    ],
    "full_translation": null,
    "lyrics_link": null
  },
  "joan-baez-5::It Ain't Me Babe": {
    "album": "Joan Baez/5",
    "album_year": 1964,
    "title": "It Ain't Me Babe",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "拒绝成为对方理想中的恋人：清醒而温和的告别",
    "interpretation_zh": "这是Bob Dylan 1964年的作品，贝兹同年收入本专辑。歌中的拒绝不是愤怒的驱逐，而是一次坦白：对方想要的是永不软弱、永远守护、随时回应的人，而歌者承认自己做不到。与上一首John Jacob Niles的《Go 'Way from My Window》相邻收录也很有意味——Dylan的开篇正呼应了那首老歌。贝兹以女性声音唱出这份拒绝，显得格外从容坚定。",
    "key_line_original": "It ain't me you're lookin' for, babe",
    "key_line_zh": "亲爱的，你要找的那个人不是我",
    "listening_note_zh": "注意副歌三声否定的递进：不是决裂的喊叫，而是把话说清后轻轻关门。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez/5",
      "https://www.bobdylan.com/songs/it-aint-me-babe/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "歌者请对方离开自己的窗前，按自己的速度走，并直言自己不是对方想要、也不是对方需要的人。对方寻找的是永远坚强、能无条件保护与辩护、为她打开每一扇门的人。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "副歌用反复的否定收束：那个人不是我，你要找的不是我。拒绝说得干脆，却没有贬低对方的渴望。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "她劝对方轻步离开，不要站在危险的边缘，因为自己只会让对方失望。对方想要永不分离、为她闭上眼睛与心、甚至为她而死的人。"
      },
      {
        "label_zh": "第三段",
        "meaning_zh": "最后她请对方融回夜色，说自己内心如石头、没有什么在动，而且并不孤单。对方想要随时扶起她、不断采花、随叫随到、一生相守的恋人，而她再次说：不是我。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Bob Dylan官方站，原作者版）",
      "url": "https://www.bobdylan.com/songs/it-aint-me-babe/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan原作者版",
      "language": "en",
      "notes": "已实际打开验证标题与完整歌词；贝兹版词句与原版基本一致。"
    }
  },
  "joan-baez-5::The Death of Queen Jane": {
    "album": "Joan Baez/5",
    "album_year": 1964,
    "title": "The Death of Queen Jane",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "传统叙事歌（Child 170）：王后难产，以命换子",
    "interpretation_zh": "这首传统叙事歌通常被认为写英格兰王后Jane Seymour，她1537年生下后来的Edward VI，十二天后病逝；歌中剖腹取子的情节是民间传说，与史实不同。Child收录了二十个版本，细节互有出入，但核心一致：王后难产多日，恳求剖开身体救孩子，众人拒绝，最终孩子得救、王后去世。贝兹的演唱庄重克制，让宫廷悲剧带着民间哀歌的质朴。",
    "key_line_original": "To rip up my two sides and save my babie",
    "key_line_zh": "剖开我的两肋，救救我的孩子",
    "listening_note_zh": "听叙事如何靠对话推进：王后的请求一次次被拒绝，紧张感在重复中累积。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez/5",
      "https://en.wikipedia.org/wiki/The_Death_of_Queen_Jane"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "Child叙事歌第170号，底层为公有领域传统文本。所指王后一般认为是亨利八世的第三任王后Jane Seymour；史实中她自然分娩后因发热去世，歌中的剖腹情节属民间传说。",
      "verse_selection_note_zh": "译的是Child 170B版标准公版全文（原拼写保留）。贝兹录音的实际选段与措辞可能与此版本不同，上线前建议对照录音核对；传统歌版本众多，此处不声称与贝兹演唱逐句一致。",
      "source_url": "https://en.wikipedia.org/wiki/The_Death_of_Queen_Jane",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Queen Jeanie, Queen Jeanie, traveld six weeks and more,",
              "zh": "珍妮王后，珍妮王后，难产了六个多星期，"
            },
            {
              "original": "Till women and midwives had quite gien her oer:",
              "zh": "直到妇人与助产婆都已对她束手无策："
            },
            {
              "original": "O if ye were women as women should be,",
              "zh": "啊，你们若是尽职的妇人，"
            },
            {
              "original": "Ye would send for a doctor, a doctor to me.'",
              "zh": "就会替我去请一位医生来。'"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "The doctor was called for and set by her bedside:",
              "zh": "医生被请来了，坐在她的床边："
            },
            {
              "original": "'What aileth thee, my ladie, thine eyes seem so red?'",
              "zh": "'夫人，您怎么了？您的眼睛为何这样红？'"
            },
            {
              "original": "'O doctor, O doctor, will ye do this for me,",
              "zh": "'啊医生，医生，您能为我做这件事吗，"
            },
            {
              "original": "To rip up my two sides and save my babie?'",
              "zh": "剖开我的两肋，救救我的孩子？'"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "'Queen Jeanie, Queen Jeanie, that's the thing I'll neer do,",
              "zh": "'珍妮王后，珍妮王后，这件事我绝不能做，"
            },
            {
              "original": "To rip up your two sides to save your babie:'",
              "zh": "剖开您的两肋去救您的孩子：'"
            },
            {
              "original": "Queen Jeanie, Queen Jeanie, traveld six weeks and more,",
              "zh": "珍妮王后，珍妮王后，难产了六个多星期，"
            },
            {
              "original": "Till women and midwives had quite gien her oer.",
              "zh": "直到妇人与助产婆都已对她束手无策。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "'O if you were doctors as doctors should be,",
              "zh": "'啊，你们若是尽职的医生，"
            },
            {
              "original": "Ye would send for King Henry, King Henry to me:'",
              "zh": "就会替我去请亨利王，请亨利王到我身边来：'"
            },
            {
              "original": "King Henry was called for and sat by her bedside,",
              "zh": "亨利王被请来了，坐在她的床边，"
            },
            {
              "original": "'What aileth thee, Jeanie? what aileth my bride?'",
              "zh": "'珍妮，你怎么了？我的新娘，你怎么了？'"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "'King Henry, King Henry, will you do this for me,",
              "zh": "'亨利王，亨利王，你能为我做这件事吗，"
            },
            {
              "original": "To rip up my two sides, and save my babie?'",
              "zh": "剖开我的两肋，救救我的孩子？'"
            },
            {
              "original": "'Queen Jeanie, Queen Jeanie, that's what I'll never do,",
              "zh": "'珍妮王后，珍妮王后，这件事我绝不能做，"
            },
            {
              "original": "To rip up your two sides to save your babie.'",
              "zh": "剖开你的两肋去救你的孩子。'"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "But with sighing and sobbing she's fallen in a swoon,",
              "zh": "但她叹息着、抽泣着，昏厥了过去，"
            },
            {
              "original": "Her side it was ript up, and her babie was found;",
              "zh": "她的身侧被剖开，孩子被取了出来；"
            },
            {
              "original": "At this bonnie babie's christning there was meikle joy and mirth,",
              "zh": "这漂亮孩子的洗礼上满是欢乐与笑声，"
            },
            {
              "original": "But bonnie Queen Jeanie lies cold in the earth.",
              "zh": "但美丽的珍妮王后已冰冷地躺在土中。"
            }
          ]
        },
        {
          "heading_zh": "第七节",
          "lines": [
            {
              "original": "Six and six coaches, and six and six more,",
              "zh": "六辆又六辆马车，六辆又六辆马车，"
            },
            {
              "original": "And royal King Henry went mourning before;",
              "zh": "尊贵的亨利王走在前面哀悼；"
            },
            {
              "original": "O two and two gentlemen carried her away,",
              "zh": "啊，绅士们两人一组抬走了她，"
            },
            {
              "original": "But royal King Henry went weeping away.",
              "zh": "而尊贵的亨利王哭泣着离去。"
            }
          ]
        },
        {
          "heading_zh": "第八节",
          "lines": [
            {
              "original": "O black were their stockings, and black were their bands,",
              "zh": "啊，他们的长袜是黑的，他们的饰带是黑的，"
            },
            {
              "original": "And black were the weapons they held in their hands;",
              "zh": "他们手中的武器也是黑的；"
            },
            {
              "original": "O black were their mufflers, and black were their shoes,",
              "zh": "啊，他们的围巾是黑的，他们的鞋子是黑的，"
            },
            {
              "original": "And black were the chevrons they drew on their luves.",
              "zh": "他们手套上绣的纹章也是黑的。"
            }
          ]
        },
        {
          "heading_zh": "第九节",
          "lines": [
            {
              "original": "They mourned in the kitchen, and the mourned in the ha,",
              "zh": "他们在厨房里哀悼，他们在大厅里哀悼，"
            },
            {
              "original": "But royal King Henry mourned langest of a':",
              "zh": "但尊贵的亨利王哀悼得最久："
            },
            {
              "original": "Farewell to fair England, farewell for evermore!",
              "zh": "永别了，美丽的英格兰，永别了！"
            },
            {
              "original": "For the fair flower of England will never shine more.",
              "zh": "因为英格兰美丽的花朵再也不会绽放光芒。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-5::Bachianas Brasileiras No. 5: Aria": {
    "album": "Joan Baez/5",
    "album_year": 1964,
    "title": "Bachianas Brasileiras No. 5: Aria",
    "category": "B",
    "songwriters": [
      "Heitor Villa-Lobos",
      "Ruth Valadares Corrêa"
    ],
    "language": "pt",
    "theme_zh": "巴西古典咏叹调：月色、晚云与如歌的人声",
    "interpretation_zh": "这是巴西作曲家Villa-Lobos 1938年为女高音与八把大提琴写的名作，贝兹只唱第一乐章《咏叹调》。结构是典型的A-B-A：首尾是无词的人声哼唱（vocalise），人声像一件乐器在长线条上滑行；中间段才唱出Ruth Valadares Corrêa的葡萄牙语诗，写粉色晚云、冉冉升起的月亮与醒来的思念（saudade）。贝兹以民谣歌手的嗓音挑战古典曲目，是本专辑最出人意料的一步。",
    "key_line_original": "A cruel saudade que ri e chora",
    "key_line_zh": "那又笑又哭的、残酷的思念",
    "listening_note_zh": "先放下歌词，听无词段落中人声与大提琴的对话；中间有词段出现时，画面感会突然变得具体。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez/5",
      "https://www.shazam.com/song/712172249/bachianas-brasileiras-no-5",
      "https://naxos.com/sungtext/pdf/557827_sung_texts_english.pdf"
    ],
    "verse_sections": [
      {
        "label_zh": "无词段落（开头）",
        "meaning_zh": "没有歌词：贝兹以哼唱唱出悠长的旋律，人声被当作乐器使用，营造黄昏将至、云层舒展的氛围。这一段不需要理解词义，听音色与气息即可。"
      },
      {
        "label_zh": "有词段落（中间）",
        "meaning_zh": "葡萄牙语诗描绘傍晚：缓慢透明的粉色云朵飘过天空，月亮温柔地升起，像一位羞怯的少女装扮晚空；大自然向天地呼喊，鸟儿停下悲鸣，海面映出月光，而柔和的月色唤醒了那又笑又哭的思念。"
      },
      {
        "label_zh": "无词段落（结尾）",
        "meaning_zh": "歌词退去，人声回到哼唱，旋律再现并渐渐收束，像月亮升起后夜色重新安静下来。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整葡萄牙语歌词（Shazam，Joan Baez版；仅有词段）",
      "url": "https://www.shazam.com/song/712172249/bachianas-brasileiras-no-5",
      "provider": "Shazam (Apple)",
      "version": "Joan Baez版",
      "language": "pt",
      "notes": "已实际打开验证标题、演唱者与葡萄牙语歌词；首尾无词哼唱段本无歌词，页面未呈现，属正常。"
    }
  },
  "joan-baez-5::Go 'Way from My Window": {
    "album": "Joan Baez/5",
    "album_year": 1964,
    "title": "Go 'Way from My Window",
    "category": "D",
    "songwriters": [
      "John Jacob Niles"
    ],
    "language": "en",
    "theme_zh": "诀别歌：请你离开我的窗前，别再打扰我",
    "interpretation_zh": "John Jacob Niles十六岁时写下这首歌，据他自述灵感来自1908年听一位掘沟工人哼唱的片段，后来整理成四段；首刊年份未完全核实，故按受保护处理。歌中人一面决绝地请旧情人离开，一面承认自己忘不了真爱，这种口是心非正是它动人的地方。Dylan的《It Ain't Me Babe》开篇借用了它的第一句，两首在本专辑中遥相呼应。",
    "key_line_original": "Go 'way from my window, go 'way from my door",
    "key_line_zh": "离开我的窗前，离开我的门前",
    "listening_note_zh": "只有两分多钟，听她如何把重复的驱赶唱得既坚决又心碎。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez/5",
      "https://en.wikipedia.org/wiki/John_Jacob_Niles"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "歌者请对方离开自己的窗前、门前与床边，不要再来打扰；同一句驱赶反复出现，像下定决心后仍需不断说服自己。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "她说要去告诉所有兄弟姐妹，自己心碎的原因全在于对方——诀别不只是私事，还要向家人交代。"
      },
      {
        "label_zh": "第三段",
        "meaning_zh": "她愿意归还信件与戒指，却坦承只要歌鸟还在唱，自己就忘不了这份真爱。决绝的外表下，留恋一览无余。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "开头的话再次响起：离开我的窗前，别再打扰我。重复让告别显得既是命令，也是自我提醒。"
      }
    ],
    "full_translation": null,
    "lyrics_link": null
  },
  "joan-baez-5::I Still Miss Someone": {
    "album": "Joan Baez/5",
    "album_year": 1964,
    "title": "I Still Miss Someone",
    "category": "C",
    "songwriters": [
      "Johnny Cash",
      "Roy Cash Jr."
    ],
    "language": "en",
    "theme_zh": "乡村情歌：热闹散场后，仍想念那个人",
    "interpretation_zh": "Johnny Cash与侄子Roy Cash Jr.合写的这首歌1958年问世，是乡村音乐的经典曲目。歌词极简：门前落叶、冷风、成双的恋人、派对的暗角，最后都落到一句“我仍想念某个人”。贝兹把男性叙述者的歌唱成自己的心事，蓝眼睛的意象因此更显柔软。她后来与Cash的友谊与合作，也让这首早期翻唱多了一层缘分。",
    "key_line_original": "And I still miss someone",
    "key_line_zh": "而我仍想念着某个人",
    "listening_note_zh": "注意副歌中“蓝眼睛”出现时旋律的打开——全歌的情感都在那一刻涌出。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez/5",
      "https://www.shazam.com/song/193069646/i-still-miss-someone-live"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "门前落叶纷飞，冷冽的野风将至，恋人们成双走过，而歌者仍想念着某个人。季节与人群都成了孤单的衬托。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "她去参加派对想找点乐子，却只找到一个昏暗的角落，因为心里仍装着那个人。热闹反而放大了缺席。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "她始终忘不了那双蓝眼睛，仿佛到处都能看见；她想念曾经拥抱自己的臂弯，想念爱意尚存的时光，也猜测对方是否为离开而后悔。她相信某处会有属于自己的人，但此刻仍在想念。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Johnny Cash原唱版）",
      "url": "https://www.shazam.com/song/193069646/i-still-miss-someone-live",
      "provider": "Shazam (Apple)",
      "version": "Johnny Cash现场版（原作者）",
      "language": "en",
      "notes": "已实际打开验证标题、演唱者、作者与完整歌词；未找到可信的贝兹版歌词页，故链原作者版，词句基本一致。"
    }
  },
  "joan-baez-5::When You Hear Them Cuckoos Hollerin'": {
    "album": "Joan Baez/5",
    "album_year": 1964,
    "title": "When You Hear Them Cuckoos Hollerin'",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "传统民歌：杜鹃叫预示下雨，猫头鹰叫预示死亡",
    "interpretation_zh": "这首传统歌属于英美“杜鹃歌”大家族：英国源头是18世纪末至19世纪初的歌谣小册，美国版本衍生出许多漂浮段落。贝兹版以民间预兆为核心——听见杜鹃叫是将要下雨的征兆，听见猫头鹰叫则有人将要死去，中间穿插上山看情人、不再回家的段落。北美民间确有把黄嘴杜鹃叫作“雨鸦”、认为其鸣叫预示下雨的说法。她的演唱带着山野气息，副歌的重复像鸟鸣本身。",
    "key_line_original": "When you hear them cuckoos hollerin'",
    "key_line_zh": "当你听见那些杜鹃在叫",
    "listening_note_zh": "副歌的重复本身就是拟声：听她如何用节奏模仿鸟鸣的催促感。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez/5",
      "https://cdss.org/publications/listen/song-of-the-month/august-2024-the-cuckoo/",
      "https://en.wikipedia.org/wiki/The_Cuckoo_(song)"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "英美传统“杜鹃歌”（Roud 413）家族的一员，底层为公有领域。贝兹版标题句写民间预兆：杜鹃叫预示下雨、猫头鹰叫预示有人死去。",
      "verse_selection_note_zh": "传统歌无固定文本，各版本段落互不相同。以下译的是Country Dance & Song Society刊载的Clarence Ashley美国传统版本全文，与贝兹录音的选段（预兆副歌、上山看情人等）并不完全相同；此处作为同族传统文本的完整翻译呈现，不声称与贝兹演唱逐句一致，上线前建议对照录音另行核对贝兹版段落。",
      "source_url": "https://cdss.org/publications/listen/song-of-the-month/august-2024-the-cuckoo/",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Gonna build me a log cabin",
              "zh": "我要给自己盖一间小木屋，"
            },
            {
              "original": "On a mountain so high,",
              "zh": "盖在高高的山上，"
            },
            {
              "original": "So I can see Willie",
              "zh": "这样我就能看见威利"
            },
            {
              "original": "As he goes on by.",
              "zh": "从山下走过。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Oh, the coo-coo is a pretty bird,",
              "zh": "啊，杜鹃是只美丽的鸟，"
            },
            {
              "original": "She warbles as she flies.",
              "zh": "她一边飞一边婉转歌唱。"
            },
            {
              "original": "She never hollers coo-coo",
              "zh": "她从不叫“咕咕”，"
            },
            {
              "original": "Till the fourth day of July.",
              "zh": "直到七月四日那一天。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "I've played cards in England,",
              "zh": "我在英格兰打过牌，"
            },
            {
              "original": "I've played cards in Spain;",
              "zh": "我在西班牙打过牌；"
            },
            {
              "original": "I'll bet you ten dollars",
              "zh": "我跟你赌十美元，"
            },
            {
              "original": "I beat you next game.",
              "zh": "下一局我一定赢你。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "Jack-a-Diamonds, Jack-a-Diamonds,",
              "zh": "方块杰克，方块杰克，"
            },
            {
              "original": "I've known you from old;",
              "zh": "我早就认识你了；"
            },
            {
              "original": "Now, you've robbed my poor pocket",
              "zh": "如今你掏空了我可怜的口袋，"
            },
            {
              "original": "Of my silver and my gold.",
              "zh": "抢走了我的银子和金子。"
            }
          ]
        },
        {
          "heading_zh": "第五节（第三节再现）",
          "lines": [
            {
              "original": "I've played cards in England,",
              "zh": "我在英格兰打过牌，"
            },
            {
              "original": "I've played cards in Spain;",
              "zh": "我在西班牙打过牌；"
            },
            {
              "original": "I'll bet you ten dollars",
              "zh": "我跟你赌十美元，"
            },
            {
              "original": "I beat you next game.",
              "zh": "下一局我一定赢你。"
            }
          ]
        },
        {
          "heading_zh": "第六节（第二节再现）",
          "lines": [
            {
              "original": "Oh, the coo-coo is a pretty bird",
              "zh": "啊，杜鹃是只美丽的鸟，"
            },
            {
              "original": "She warbles as she flies",
              "zh": "她一边飞一边婉转歌唱。"
            },
            {
              "original": "She never hollers coo-coo",
              "zh": "她从不叫“咕咕”，"
            },
            {
              "original": "Till the fourth day of July.",
              "zh": "直到七月四日那一天。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-5::Birmingham Sunday": {
    "album": "Joan Baez/5",
    "album_year": 1964,
    "title": "Birmingham Sunday",
    "category": "B",
    "songwriters": [
      "Richard Fariña"
    ],
    "language": "en",
    "theme_zh": "纪念1963年伯明翰教堂爆炸案中逝去的四个女孩",
    "interpretation_zh": "1963年9月15日，阿拉巴马州伯明翰第十六街浸信会教堂遭种族主义者放置炸弹爆炸，四名非裔女孩——Addie Mae Collins、Denise McNair、Cynthia Wesley与Carol Robertson——不幸遇难。Richard Fariña为此写下这首歌，贝兹1964年的演唱后来被Spike Lee用作纪录片《4 Little Girls》的主题。歌曲以数数的方式逐一点名，用唱诗班仍在歌唱自由作结尾，让哀悼与坚持并存。聆听时请以纪念的心情对待这段历史。",
    "key_line_original": "And the choir kept singing of freedom",
    "key_line_zh": "而唱诗班仍在歌唱自由",
    "listening_note_zh": "每段结尾同一句的重复，是全歌的脊梁：暴行之后，歌声没有停下。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez/5",
      "https://www.shazam.com/song/712172425/birmingham-sunday",
      "https://en.wikipedia.org/wiki/Birmingham_Sunday"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "歌者请听者靠近身边，她要轻声唱一首不会伤害任何人的歌：在伯明翰的那个星期日，鲜血如酒流淌，而唱诗班仍在歌唱自由。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "寒冷的秋日清晨不见阳光，Addie Mae Collins成为第一个名字；在那座老浸信会教堂里，本没有逃跑的理由，唱诗班仍在歌唱自由。"
      },
      {
        "label_zh": "第三段",
        "meaning_zh": "乌云密布，秋风吹起，Denise McNair使数目变成二；死亡的猎鹰是她们认识的生灵，唱诗班仍在歌唱自由。"
      },
      {
        "label_zh": "第四段",
        "meaning_zh": "教堂里挤满了人，无人能看见Cynthia Wesley是第三个；她的祈祷与心意足以令你我羞愧，唱诗班仍在歌唱自由。"
      },
      {
        "label_zh": "第五段",
        "meaning_zh": "年幼的Carol Robertson走进门，凶手给她的号码是四；她只求一份祝福，别无所求，唱诗班仍在歌唱自由。"
      },
      {
        "label_zh": "第六段",
        "meaning_zh": "那个星期日，一声巨响震动大地，全世界的人都回过头来，因为无人记得更怯懦的声音；唱诗班仍在歌唱自由。"
      },
      {
        "label_zh": "第七段",
        "meaning_zh": "林中的人曾以谜语问歌者：蓝海里长多少黑莓？她含泪反问：森林里有多少艘黑船？荒诞的问题映照出无法用常理解释的罪行。"
      },
      {
        "label_zh": "第八段",
        "meaning_zh": "星期日来过又过去，歌者能做的只是再唱这首歌，唱得轻柔、不伤害任何人，而唱诗班仍在歌唱自由。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Joan Baez版）",
      "url": "https://www.shazam.com/song/712172425/birmingham-sunday",
      "provider": "Shazam (Apple)",
      "version": "Joan Baez版",
      "language": "en",
      "notes": "已实际打开验证标题、演唱者与八段完整歌词。"
    }
  },
  "joan-baez-5::So We'll Go No More A-Roving": {
    "album": "Joan Baez/5",
    "album_year": 1964,
    "title": "So We'll Go No More A-Roving",
    "category": "D",
    "songwriters": [
      "Lord Byron",
      "Richard Dyer-Bennet"
    ],
    "language": "en",
    "theme_zh": "拜伦诗篇：心仍年轻，身体却需要休息",
    "interpretation_zh": "歌词来自拜伦1817年写给Thomas Moore的信中诗篇，拜伦时年二十九岁，自嘲放纵的生活已使自己疲惫。诗本身早已进入公有领域，但贝兹唱的是Richard Dyer-Bennet 1955年的谱曲版本（词句略有改动），该谱曲仍受保护，故本站按受保护处理，只作逐段大意。短短一分多钟里，贝兹把“不再夜游”的决定唱得既洒脱又惆怅，是专辑中最轻盈的一首告别。",
    "key_line_original": "And love itself must rest",
    "key_line_zh": "而爱本身也需要休息",
    "listening_note_zh": "全歌只有三小节，听她如何在月光意象中把疲惫唱成一种体面的收场。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez/5",
      "https://en.wikipedia.org/wiki/So,_we%27ll_go_no_more_a_roving"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "歌者说，我们不再在深夜里四处游荡了，尽管心依然多情、月亮依然明亮。欲望未减，决定却已作出。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "她用剑与鞘作比：剑会磨穿鞘，灵魂会磨穿胸膛，心必须停下来呼吸，连爱本身也需要休息。"
      },
      {
        "label_zh": "第三段",
        "meaning_zh": "夜晚本是为爱而设，白昼又回来得太快；但即便如此，我们也不再借着月光去游荡了。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "拜伦原诗全文（公有领域，Wikipedia）",
      "url": "https://en.wikipedia.org/wiki/So,_we%27ll_go_no_more_a_roving",
      "provider": "Wikipedia",
      "version": "拜伦原诗文本（非Dyer-Bennet谱曲版歌词页）",
      "language": "en",
      "notes": "已实际打开验证：页面给出拜伦原诗三节全文并说明Dyer-Bennet谱曲词句略有改动。链接为公版诗文本，不冒充受保护谱曲版的歌词页。"
    }
  },
  "joan-baez-5::O'Cangaceiro": {
    "album": "Joan Baez/5",
    "album_year": 1964,
    "title": "O'Cangaceiro",
    "category": "C",
    "songwriters": [
      "Alfredo Ricardo do Nascimento",
      "Zé do Norte"
    ],
    "language": "pt",
    "theme_zh": "巴西东北部匪帮之歌：《编织蕾丝的女人》",
    "interpretation_zh": "这首歌原名《Mulher Rendeira》（编织蕾丝的女人），与巴西东北部传奇匪首Lampião及其cangaceiros匪帮有关，Zé do Norte将其改编用于1953年获戛纳大奖的电影《O Cangaceiro》，成为国际知名的巴西旋律；专辑署名为Alfredo Ricardo do Nascimento，即Zé do Norte本人。贝兹以葡萄牙语演唱，节奏明快，副歌反复呼唤编织蕾丝的女人，歌词带有东北部民间歌谣的质朴与挑逗。署名与来源说法不一，此处按专辑署名并注明原名。",
    "key_line_original": "Olê, mulher rendeira",
    "key_line_zh": "哦，编织蕾丝的女人",
    "listening_note_zh": "听副歌呼唤式的重复与吉他节奏——这是全专辑最具舞曲感的一首。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez/5",
      "https://en.wikipedia.org/wiki/Lampião",
      "https://www.allmusic.com/artist/z%C3%A9-do-norte-mn0001775156"
    ],
    "verse_sections": [
      {
        "label_zh": "副歌",
        "meaning_zh": "歌者反复呼唤编织蕾丝的女人，语气亲昵而热烈，副歌的重复像民间舞曲的口号，把听众带进巴西东北部的集市与节庆气氛。"
      },
      {
        "label_zh": "主歌",
        "meaning_zh": "主歌以民间歌谣的方式表达倾慕与相邀，意象来自日常生活与手工劳作；蕾丝编织既是女子的手艺，也成为歌者借以接近她的由头。"
      },
      {
        "label_zh": "整体",
        "meaning_zh": "全歌结构简单、靠副歌推进，重点不在叙事而在节奏与呼唤感；贝兹的葡语发音与轻快的吉他，让这首匪帮之歌显得明亮而非凶悍。"
      }
    ],
    "full_translation": null,
    "lyrics_link": null
  },
  "joan-baez-5::The Unquiet Grave": {
    "album": "Joan Baez/5",
    "album_year": 1964,
    "title": "The Unquiet Grave",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "传统叙事歌（Child 78）：墓前守候一年零一天",
    "interpretation_zh": "Child叙事歌第78号，又名《Cold Blows the Wind》，是英美传统中最动人的哀歌之一：恋人在墓前守候一年零一天，亡者终于开口，请生者不要再哭泣、让自己安睡；生者只求一吻，亡者警告说自己的嘴唇冰冷如泥土，吻了便命不久长。不同版本中逝者性别互换，结尾也有花朵凋零、等待春回等变体。贝兹以它为专辑收尾，哀伤而宁静。",
    "key_line_original": "One only kiss from your lily-white lips",
    "key_line_zh": "只要你百合般洁白嘴唇的一个吻",
    "listening_note_zh": "听对话的推进：守候、亡者开口、求吻、警告——每一节都把生死之隔写得更清楚。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez/5",
      "https://en.wikisource.org/wiki/Page:Folk_Songs_from_Somerset.djvu/40",
      "https://archive.sacred-texts.com/neu/eng/child/ch078.htm"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "Child叙事歌第78号，底层为公有领域传统文本。生者在恋人墓前守候一年零一天，亡者开口请其离去，生者求一吻而被警告。",
      "verse_selection_note_zh": "译的是《Folk Songs from Somerset》所载版本全文（逝者为女性）。贝兹录音的版本中逝者性别与选段可能不同，Child各版本亦互有出入；此处不声称与贝兹演唱逐句一致，上线前建议对照录音核对。",
      "source_url": "https://en.wikisource.org/wiki/Page:Folk_Songs_from_Somerset.djvu/40",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Cold blows the wind to my true love,",
              "zh": "寒风吹向我的真爱，"
            },
            {
              "original": "And gently drops the rain.",
              "zh": "雨点轻轻落下。"
            },
            {
              "original": "I never had but one sweetheart,",
              "zh": "我一生只有一个恋人，"
            },
            {
              "original": "And in greenwood she lies slain.",
              "zh": "她被杀害，躺在绿林之中。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "I'll do as much for my sweetheart",
              "zh": "我要为我的恋人做尽我所能，"
            },
            {
              "original": "As any young man may;",
              "zh": "如任何年轻人所能做的那样；"
            },
            {
              "original": "I'll sit and mourn all on her grave,",
              "zh": "我要坐在她的坟墓上哀悼，"
            },
            {
              "original": "A twelvemonth and a day.",
              "zh": "整整一年零一天。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "The twelvemonth and the day was past,",
              "zh": "一年零一天过去了，"
            },
            {
              "original": "The ghost began to speak:",
              "zh": "亡魂开始说话："
            },
            {
              "original": "What make you, sitting upon my grave,",
              "zh": "你为何坐在我的坟墓上，"
            },
            {
              "original": "And will not let me sleep?",
              "zh": "不让我安睡？"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "What is it that you want of me,",
              "zh": "你想要我什么，"
            },
            {
              "original": "And will not let me sleep?",
              "zh": "为何不让我安睡？"
            },
            {
              "original": "Your salted tears they trickle down",
              "zh": "你咸涩的泪水滴落下来，"
            },
            {
              "original": "And wet my winding sheet.",
              "zh": "打湿了我的裹尸布。"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "What dost thou want of me, true heart,",
              "zh": "真心的人，你想要我什么，"
            },
            {
              "original": "Of me what dost thou crave?",
              "zh": "你向我求什么？"
            },
            {
              "original": "One only kiss from your lily-white lips,",
              "zh": "只要你百合般洁白嘴唇的一个吻，"
            },
            {
              "original": "Then I'll go from your grave.",
              "zh": "然后我就离开你的坟墓。"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "My lips are cold as clay, sweetheart,",
              "zh": "我的嘴唇冰冷如泥土，亲爱的，"
            },
            {
              "original": "My breath smells earthy and strong,",
              "zh": "我的气息带着浓重的土腥，"
            },
            {
              "original": "And if you kiss my lily-white lips",
              "zh": "你若吻我百合般洁白的嘴唇，"
            },
            {
              "original": "Your time will not be long.",
              "zh": "你的时日便不会长久。"
            }
          ]
        },
        {
          "heading_zh": "第七节",
          "lines": [
            {
              "original": "My time be short, my time be long,",
              "zh": "我的时日无论短暂还是长久，"
            },
            {
              "original": "To-morrow or to-day,",
              "zh": "无论是明天还是今天，"
            },
            {
              "original": "May Christ in Heaven have all my soul-",
              "zh": "愿天上的基督收纳我的灵魂——"
            },
            {
              "original": "But I'll kiss your lips of clay.",
              "zh": "但我仍要吻你泥土般的嘴唇。"
            }
          ]
        },
        {
          "heading_zh": "第八节",
          "lines": [
            {
              "original": "When shall we meet again, sweetheart?",
              "zh": "我们何时再相见，亲爱的？"
            },
            {
              "original": "When shall we meet again?",
              "zh": "我们何时再相见？"
            },
            {
              "original": "When the oaken leaves that fall from the trees",
              "zh": "当橡树上落下的叶子"
            },
            {
              "original": "Are green—and spring again.",
              "zh": "重新变绿、再次发芽之时。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "farewell-angelina::Farewell, Angelina": {
    "album": "Farewell, Angelina",
    "album_year": 1965,
    "title": "Farewell, Angelina",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "在一连串荒诞、动荡的梦境意象中向安杰丽娜告别，叙述者认定自己必须离开，去寻找安静。",
    "interpretation_zh": "这是迪伦写下却多年未正式发行自己版本的歌，贝兹1965年的演唱反而成了它最早广为人知的面貌。歌里没有清楚的故事线，只有不断变形的画面：被盗的钟、空桌、海岸、纸牌人物、海盗、屋顶上的舞蹈与越来越失控的天空。告别因此不像情人间的争吵，更像一个人看着熟悉世界崩坏，决定抽身。贝兹唱得异常平稳克制，越是平静，意象的疯狂越显得无处安放；每节末尾天空的状态都在恶化，离开也从选择变成不得不然。",
    "key_line_original": "the sky is on fire and I must go",
    "key_line_zh": "天空燃着火，我必须走了。",
    "listening_note_zh": "留意每节结尾对天空的描写如何一步步升级，像警报声越来越近。",
    "sources": [
      "https://www.bobdylan.com/songs/farewell-angelina/",
      "https://en.wikipedia.org/wiki/Farewell,_Angelina",
      "https://www.shazam.com/song/1791831350/farewell-angelina"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "开场便是一幅失序的图景：象征秩序的钟声被夺走，乐声迟缓，天空仿佛燃烧。叙述者没有解释缘由，只说自己必须追随那声音、必须离去，告别从一开始就带着被迫感。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他劝对方不要愤怒或责怪，也无须证明什么；海边一张空桌已经说明关系与生活的空缺。天空在颤抖，他的离开不是惩罚谁，而是承认局面无法挽回。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "纸牌里的王后与侍从离场，大批流浪者穿过守卫，曾经热闹的位置换了主人。世界像一局被打乱的牌，他说不久后再见，却更像给告别留一句体面的空话。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "斜眼海盗在阳光下开枪取乐，邻居还为每一声枪响喝彩。暴力被当成娱乐，天空也随之变色；他意识到再停留只会更危险，必须尽快脱身。"
      },
      {
        "label_zh": "第五节",
        "meaning_zh": "怪兽与小精灵在屋顶跳着旧式探戈，化妆师替死者合上眼睛，以免场面难堪。荒诞与死亡被粉饰成表演，天空也像感到羞耻，他只能赶快离开这场闹剧。"
      },
      {
        "label_zh": "第六节",
        "meaning_zh": "最后枪声、投石与绑在时钟上的炸弹一起出现，时间本身也被武器化。他任人给他安任何名字，只求去一个安静的地方；天空已经爆发，告别至此再无回旋。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Bob Dylan 官方站，作者版）",
      "url": "https://www.bobdylan.com/songs/farewell-angelina/",
      "provider": "Bob Dylan official site",
      "version": "Bob Dylan (songwriter)",
      "language": "en",
      "notes": "已打开验证：官方站页面标题为 Farewell, Angelina，载完整英文歌词及版权行。琼版另有 Shazam 页，见 sources。"
    }
  }
,
  "farewell-angelina::Daddy, You Been on My Mind": {
    "album": "Farewell, Angelina",
    "album_year": 1965,
    "title": "Daddy, You Been on My Mind",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "分手后仍时常想起对方，却坚持这不是哀求、不是忘不掉，只是一个人心里留下的惦念。",
    "interpretation_zh": "迪伦原作题为《Mama, You Been on My Mind》，1964年写成，自己的版本直到1991年才正式发行；贝兹把称呼改成 Daddy 后唱进这张专辑，是这首歌早期最重要的商业录音之一。歌的动人处在分寸感：她反复声明不惹麻烦、不纠缠、不自怜，也不在乎对方如今与谁在一起，可每一节又回到那句惦念。越是说得轻描淡写，越显出放不下。贝兹清亮而带一点倔强的嗓音，把这种体面与不甘唱得格外真实。",
    "key_line_original": "Daddy, you been on my mind",
    "key_line_zh": "亲爱的，我一直惦记着你。",
    "listening_note_zh": "听她每次唱到惦念那句时的停顿，像把话说出口又收回一半。",
    "sources": [
      "https://www.bobdylan.com/songs/mama-you-been-my-mind/",
      "https://en.wikipedia.org/wiki/Mama,_You_Been_on_My_Mind",
      "https://en.wikipedia.org/wiki/Farewell,_Angelina"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "她把这份想念归因于阳光、天气或自己正站在的十字路口，仿佛只是环境使然。找了许多外在理由之后，她还是承认：对方确实一直在她心头。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "她急忙澄清自己不是来找麻烦，也不是哀求复合，更没有整夜在屋里痛苦徘徊。否认得越完整，越像在说服自己，而非说服对方，分寸里全是倔强。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "她说自己的思绪也许混乱狭窄，但对方去过哪里、明天与谁醒来，她都不想过问。这种故作不在乎，与始终惦记形成全歌最微妙的矛盾。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "她不要求对方回答是或否，也明白自己没有立场安排对方的去处。她只是在心里低声呼吸，假装不知道自己其实什么都明白，也什么都放不下。"
      },
      {
        "label_zh": "第五节",
        "meaning_zh": "结尾她想象对方清晨照镜子时身边没有她，并好奇对方能否像她看他那样清楚地看见自己。惦念最终变成一种更深的理解，而非占有，这正是全歌的温柔之处。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Bob Dylan 官方站，作者版，原题 Mama）",
      "url": "https://www.bobdylan.com/songs/mama-you-been-my-mind/",
      "provider": "Bob Dylan official site",
      "version": "Bob Dylan (songwriter)",
      "language": "en",
      "notes": "已打开验证：官方站以原题 Mama, You Been On My Mind 载完整歌词；琼版把 Mama 改为 Daddy，末节人称亦相应调整，其余内容基本一致。"
    }
  }
,
  "farewell-angelina::It's All Over Now, Baby Blue": {
    "album": "Farewell, Angelina",
    "album_year": 1965,
    "title": "It's All Over Now, Baby Blue",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "对 Baby Blue 的决绝告别：带上能带走的，离开旧生活，因为一切已经结束，只能重新开始。",
    "interpretation_zh": "这首歌1965年先出现在迪伦自己的专辑中，歌词受象征主义诗歌影响，人物与意象层层叠叠：孤儿、圣徒、赌徒、画家、水手、军队与流浪汉。Baby Blue 究竟是谁，历来猜测不断，有人联想到贝兹、民谣听众或迪伦自己，但并无定论，不必坐实。贝兹同年翻唱它，处境本身就耐人寻味——她用近乎圣洁的高音唱出驱逐与告别，使残酷的话听来像祝福。电吉他的加入也让这首歌成为她告别纯民谣阶段的标志之一。",
    "key_line_original": "it's all over now, Baby Blue",
    "key_line_zh": "一切都结束了，宝贝蓝。",
    "listening_note_zh": "留意副歌式收束句每次落下时，语气是冷静宣判还是温柔放手。",
    "sources": [
      "https://www.bobdylan.com/songs/its-all-over-now-baby-blue",
      "https://en.wikipedia.org/wiki/It's_All_Over_Now,_Baby_Blue",
      "https://www.shazam.com/song/295743821/its-all-over-now-baby-blue"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "开场就是逐客令：现在必须走，只能带走自以为能留下的东西，而且要快。持枪的孤儿与走来的圣徒同时出现，旧世界既危险又像在举行一场审判。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "公路属于敢赌的人，叙述者劝对方凭直觉上路，把偶然得来的经验当行囊。空手的画家在床单上涂抹怪图案，连天空都在脚下折叠，熟悉的住所已不再可靠。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "晕船的水手与驯鹿军队都在往家走，刚离开的恋人带走了地板上的毯子，连地毯都在移动。所有依托都在撤退，留下的人只能承认关系与时代一同结束。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "最后他劝对方抛下垫脚石与已逝之人，因为死者不会跟随；门口敲门的流浪汉穿着他旧日的衣服，像过去的自己找上门来。划一根火柴，重新开始，是唯一的出路。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Bob Dylan 官方站，作者版）",
      "url": "https://www.bobdylan.com/songs/its-all-over-now-baby-blue",
      "provider": "Bob Dylan official site",
      "version": "Bob Dylan (songwriter)",
      "language": "en",
      "notes": "已打开验证：官方站页面标题与完整英文歌词无误。琼版 Shazam 页见 sources，个别词句与作者版略有出入。"
    }
  }
,
  "farewell-angelina::The Wild Mountain Thyme": {
    "album": "Farewell, Angelina",
    "album_year": 1965,
    "title": "The Wild Mountain Thyme",
    "category": "D",
    "songwriters": [
      "Traditional",
      "Francis McPeake (adaptation)",
      "Robert Tannahill (source poem)"
    ],
    "language": "en",
    "theme_zh": "夏日里邀请姑娘同去采野山百里香，在石楠花丛中许下朴素而长久的相伴。",
    "interpretation_zh": "这首歌的源头是苏格兰诗人坦纳希尔19世纪初的《The Braes of Balquhither》，贝尔法斯特音乐家弗朗西斯·麦克皮克在20世纪50年代将其改编成如今广为流传的版本，并主张过版权；因此本站按受保护作品处理，只给大意与外链。歌里没有城堡与财富，只有夏日、清泉、花与反复的邀请。贝兹唱得轻盈舒展，低音提琴衬托下，副歌像一群人边走边唱。最后一节谈到真爱离去便再寻他人，听来洒脱，细想却藏着民歌特有的生命韧性。",
    "key_line_original": "Will ye go, lassie, go?",
    "key_line_zh": "姑娘，你愿意跟我去吗？",
    "listening_note_zh": "听副歌的集体感：它不像独唱情歌，更像邀人一起走进山野。",
    "sources": [
      "https://music.apple.com/ca/song/the-wild-mountain-thyme/712077372",
      "https://en.wikipedia.org/wiki/Wild_Mountain_Thyme",
      "https://en.wikipedia.org/wiki/Farewell,_Angelina"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "夏天将至，树木开花，野山百里香在盛开的石楠丛中生长。叙述者向姑娘发出邀请，季节与山野本身就是最有力的说辞，仿佛不去便辜负了好时光。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "他提议大家一起去，在石楠花丛中采摘野山百里香，并反复问姑娘愿不愿意同行。邀请从两个人的私语扩大成众人的同游，爱情因此显得坦荡而明亮。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他许诺在清澈的泉边为爱人搭一座凉棚，再把山间的花都堆放在上面。没有贵重聘礼，只有亲手营造的居所与满山的花，朴素却郑重而真诚。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他说若真爱离去，自己终会再找到另一个人，一同去采那山野百里香。这一节常被看作后来添入的转折：失去之后生活仍要继续，山花年年还会开。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，琼·贝兹版）",
      "url": "https://music.apple.com/ca/song/the-wild-mountain-thyme/712077372",
      "provider": "Apple Music",
      "version": "Joan Baez",
      "language": "en",
      "notes": "已打开验证：页面为 The Wild Mountain Thyme by Joan Baez，标注1965年、时长4:37，属本专辑；歌词正文在 Apple Music 应用内显示。D类按受保护处理。"
    }
  }
,
  "farewell-angelina::Ranger's Command": {
    "album": "Farewell, Angelina",
    "album_year": 1965,
    "title": "Ranger's Command",
    "category": "B",
    "songwriters": [
      "Woody Guthrie"
    ],
    "language": "en",
    "theme_zh": "牛仔的律令是握紧枪、绝不逃跑；一位无名姑娘在盗牛贼夜袭时双枪迎战，成为全歌的英雄。",
    "interpretation_zh": "伍迪·格思里根据传统牛仔民谣《The Fair Maid on the Plains》一类素材改写了这首歌，原版唱片封套也注明了这一来源。故事很短，却把西部神话翻了个面：发号施令、冲在最前面的不是牛仔头领，而是那位被邀去赶牛的姑娘。她愿意同行、愿意喝苦酒，夜里盗贼来袭时又第一个起身。贝兹以柔和的嗓音唱这首枪与土地的歌，少了粗粝，多了抒情，反而让姑娘的勇敢显得格外醒目，也呼应了她一生对女性力量的关注。",
    "key_line_original": "fight for your land",
    "key_line_zh": "为你们的土地而战。",
    "listening_note_zh": "留意最后一节姑娘发令时，贝兹的语气如何从叙事变成号召。",
    "sources": [
      "https://woodyguthrie.org/Lyrics/Rangers_Command.htm",
      "https://secondhandsongs.com/work/141984/all",
      "https://en.wikipedia.org/wiki/Farewell,_Angelina"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "叙述者召集各地的牛仔，要教他们巡逻队的律令：握住六响枪，只要枪里还有子弹就绝不逃跑。这既是行规，也是全歌反复回响的誓言。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他遇见一位不知姓名的姑娘，邀她一同去赶牛；她爽快答应，说愿意去寒冷的牛群营地，也愿意喝那杯苦酒。她的干脆为后面的英勇埋下伏笔。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "秋天他们赶着肥牛上路，盗牛贼却在深夜突袭。姑娘从温暖的被窝中起身迎战，毫不迟疑，故事的中心一下子从牛仔转到了她身上，令人措手不及。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "她双手各握一支枪，号召牛仔们为自己的土地而战、绝不退缩。开头的律令由她亲口重申，英雄形象就此完成，也让誓言有了具体的执行者。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Woody Guthrie 官方站，作者版）",
      "url": "https://woodyguthrie.org/Lyrics/Rangers_Command.htm",
      "provider": "Woody Guthrie official site",
      "version": "Woody Guthrie (songwriter)",
      "language": "en",
      "notes": "已打开验证：官方站页面标题为 Ranger's Command by Woody Guthrie，载完整歌词与版权行；琼版个别措辞略有不同。"
    }
  }
,
  "farewell-angelina::Colours": {
    "album": "Farewell, Angelina",
    "album_year": 1965,
    "title": "Colours",
    "category": "C",
    "songwriters": [
      "Donovan"
    ],
    "language": "en",
    "theme_zh": "用黄色、绿色与蓝色描绘清晨醒来时所爱之人与世界，爱意最终落到对自由的谨慎理解上。",
    "interpretation_zh": "这是苏格兰歌手多诺万1965年的作品，与《Baptism》专辑里叶夫图申科的同名诗作毫无关系，勿混淆。多诺万说这首歌是录音时即兴写成的，结构简单得像儿歌：每节一种颜色，配上清晨醒来的重复句。贝兹的版本加入电吉他，节奏轻快，是全碟最明亮的一首。歌词表面只谈发色、天空与庄稼，深处却在最后一节转弯——自由这个词不能轻易出口，因为它总让他想起被爱过的时光。简单与深情并存，正是它的魅力。",
    "key_line_original": "Freedom is a word I rarely use",
    "key_line_zh": "自由，是我很少轻易说出口的词。",
    "listening_note_zh": "听每节颜色递进时编曲的轻快感，以及最后一节语气如何沉下来。",
    "sources": [
      "https://www.luckyvoicekaraoke.com/sing/songs/10578-donovan/colours-karaoke",
      "https://en.wikipedia.org/wiki/Colours_(Donovan_song)",
      "https://en.wikipedia.org/wiki/Farewell,_Angelina"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "黄色是真爱头发的颜色；清晨两人一同醒来，是他最喜欢的时刻。爱情先落在最亲近、最具体的细节上，画面温暖而日常，毫无距离感。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "绿色是晨光中闪亮庄稼的颜色，醒来的时刻依旧最值得珍惜。视线从爱人扩展到田野，整个清晨的世界都被爱意照亮，连田野也成了情话的一部分。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "蓝色是天空的颜色，同样在清晨醒来时被看见。发色、庄稼、天空由近及远，构成一幅层次分明的晨景，歌的色彩也随之层层打开、愈发明亮。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "见到她时心里涌起柔和安宁的感觉，那仍是他最喜欢的时刻。颜色退到背景，情绪本身成为主题，简单的一句哼唱里全是满足，不需要更多言语来证明。"
      },
      {
        "label_zh": "第五节",
        "meaning_zh": "他说自由这个词自己很少不假思索地使用，因为一说起它，就会想起曾经被爱的时光。结尾为轻快的情歌添上一层回望：自由与被爱，原来并不矛盾。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Lucky Voice，原唱 Donovan 版）",
      "url": "https://www.luckyvoicekaraoke.com/sing/songs/10578-donovan/colours-karaoke",
      "provider": "Lucky Voice Karaoke",
      "version": "Donovan (original artist)",
      "language": "en",
      "notes": "已打开验证：页面标题为 Colours lyrics - Donovan，载完整英文歌词（卡拉OK分音节排版）。未找到可信的琼版歌词直达页，故用原唱版；琼版节序与原唱基本一致，绿与蓝两节顺序可能互换。"
    }
  }
,
  "farewell-angelina::A Satisfied Mind": {
    "album": "Farewell, Angelina",
    "album_year": 1965,
    "title": "A Satisfied Mind",
    "category": "B",
    "songwriters": [
      "Joe \"Red\" Hayes",
      "Jack Rhodes"
    ],
    "language": "en",
    "theme_zh": "真正的富有不是金钱名望，而是拥有一颗知足的心；钱买不回青春、朋友与温暖的心。",
    "interpretation_zh": "这首乡村歌曲由乔·“雷德”·海斯与杰克·罗兹写成，海斯说歌里的话多来自母亲平日的教诲，标题则源于岳父一句“世上最富有的人，是知足的人”。1955年波特·瓦格纳的版本登上乡村榜首位，此后被无数歌手翻唱。贝兹把它唱成近乎福音歌的沉思，曼陀林与电吉他轻轻衬托，高音在最后一节尤其动人。她唱的不是说教，而是一个看透得失的人的自白：失去一切之后，反而更富有。这也是她走向乡村曲目的重要一步。",
    "key_line_original": "money won't buy back your youth",
    "key_line_zh": "金钱买不回你的青春。",
    "listening_note_zh": "留意最后一节她如何把知足唱成临终的安宁，而非口号。",
    "sources": [
      "https://www.shazam.com/en-gb/song/394729447/a-satisfied-mind",
      "https://en.wikipedia.org/wiki/A_Satisfied_Mind",
      "https://en.wikipedia.org/wiki/Farewell,_Angelina"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "人们常说若有别人的钱，就能按自己的方式生活；但他们不知道，十个富人里也难找到一个真正知足。开场便把财富与满足划清界限，为后面的人生自述定下基调。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "叙述者自述曾拥有财富与名声，足以在人生游戏中起步，却突然失去每一分钱。意外的是，他说自己如今反而更富有，因为他有了知足的心。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "金钱买不回老去的青春、孤独时的朋友，也暖不了一颗变冷的心。与知足者相比，最富有的人有时也像乞丐——这是全歌最核心的价值判断。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "当生命走到尽头，他终将离开亲友与这个世界，但有一件事确定无疑：他会带着知足的心离开。知足至此从生活智慧升华为面对死亡的坦然。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Hamilton Camp 版）",
      "url": "https://www.shazam.com/en-gb/song/394729447/a-satisfied-mind",
      "provider": "Shazam (Apple)",
      "version": "Hamilton Camp (other version)",
      "language": "en",
      "notes": "已打开验证：页面为 A Satisfied Mind - Hamilton Camp，标注词曲作者 Jack Rhodes、Joe Hayes，载完整歌词。未找到可信的琼版歌词直达页，故用此正规平台的其他版本，歌词与琼版基本一致。"
    }
  }
,
  "farewell-angelina::The River in the Pines": {
    "album": "Farewell, Angelina",
    "album_year": 1965,
    "title": "The River in the Pines",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "玛丽与河上小伙子查理春天成婚，查理却在威斯康星的急流中丧生，两人最终同葬于奇珀瓦河畔的孤坟。",
    "interpretation_zh": "这是全碟最接近贝兹早期风格的一首：传统美国民谣，吉他伴奏简单，叙事却完整而残酷。春天的新婚与秋天的归期承诺形成对照，承诺越具体，死亡越猝不及防。歌里没有哭喊，查理的遗体被静静发现，结尾只剩放排人年年在坟上种野花；玛丽如何死去并未明说，“两个年轻恋人的坟”一句便把一切补完。贝兹唱得像在讲述一个流传已久的地方传说，悲伤被时间磨得光滑，却依然锋利。",
    "key_line_original": "From the river in the pines",
    "key_line_zh": "来自松林中的那条河。",
    "listening_note_zh": "听每节末尾那句地名式的收束，如何把爱情、死亡与河流绑在一起。",
    "sources": [
      "https://www.traditionalmusic.co.uk/baez/pdf/the_river_in_the_pines-joan-baez.pdf",
      "https://www.shazam.com/song/1837247725/the-river-in-the-pines-remastered-2025",
      "https://www.library.wisc.edu/news/2017/07/20/pinery-boys-songs-and-songcatching-in-the-lumberjack-era/"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统美国民谣，写威斯康星州奇珀瓦河一带伐木放排者的悲剧；早期民歌索引曾指向 Rickaby、Lomax 等人的伐木歌收藏，确切源头与作者未核实。底层文本属公有领域。",
      "verse_selection_note_zh": "以下按与贝兹演唱对应的传统四节文本完整翻译（每节八行）；其他版本在措辞与细节上可能有出入，不声称与录音逐字完全一致。玛丽之死歌中并未明说，只由结尾“两个年轻恋人的坟”暗示。",
      "source_url": "https://www.traditionalmusic.co.uk/baez/pdf/the_river_in_the_pines-joan-baez.pdf",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Oh, Mary was a maiden",
              "zh": "哦，玛丽还是个少女，"
            },
            {
              "original": "When the birds began to sing.",
              "zh": "那时鸟儿开始歌唱；"
            },
            {
              "original": "She was sweeter than the blooming rose",
              "zh": "她比盛开的玫瑰更甜美，"
            },
            {
              "original": "So early in the spring.",
              "zh": "在那早春时节。"
            },
            {
              "original": "Her thoughts were gay and happy",
              "zh": "她的心思欢快而明亮，"
            },
            {
              "original": "And the morning gay and fine,",
              "zh": "清晨也明媚美好，"
            },
            {
              "original": "For her lover was a river boy",
              "zh": "因为她的恋人是个河上的小伙子，"
            },
            {
              "original": "From the river in the pines.",
              "zh": "来自松林中的那条河。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Now Charlie, he got married",
              "zh": "如今查理娶了他的玛丽，"
            },
            {
              "original": "To his Mary in the spring",
              "zh": "就在那个春天，"
            },
            {
              "original": "When the trees were budding early",
              "zh": "树木早早发芽，"
            },
            {
              "original": "And the birds began to sing.",
              "zh": "鸟儿开始歌唱的时候。"
            },
            {
              "original": "But early in the autumn",
              "zh": "但他说，到了初秋，"
            },
            {
              "original": "When the fruit is in the wine,",
              "zh": "当果实酿成酒时，"
            },
            {
              "original": "I'll return to you, my darling",
              "zh": "我会回到你身边，我的爱人，"
            },
            {
              "original": "From the river in the pines.",
              "zh": "从松林中的那条河回来。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "It was early in the morning",
              "zh": "那是一个清晨，"
            },
            {
              "original": "In Wisconsin's dreary clime",
              "zh": "在威斯康星阴沉的土地上，"
            },
            {
              "original": "When he rode the fatal rapids",
              "zh": "他乘着木排冲下致命的急流，"
            },
            {
              "original": "For that last and fatal time.",
              "zh": "那是最后一次，也是致命的一次。"
            },
            {
              "original": "They found his body lying",
              "zh": "人们发现他的遗体躺在"
            },
            {
              "original": "On the rocky shore below",
              "zh": "下游岩石嶙峋的岸边，"
            },
            {
              "original": "Where the silent water ripples",
              "zh": "那里寂静的水面泛着涟漪，"
            },
            {
              "original": "And the whispering cedars blow.",
              "zh": "雪松在风中低语。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "Now every raft of lumber",
              "zh": "如今每一排顺流而下的木材，"
            },
            {
              "original": "That comes down the Chippewa,",
              "zh": "沿着奇珀瓦河漂来时，"
            },
            {
              "original": "There's a lonely grave that's",
              "zh": "都会经过一座孤坟，"
            },
            {
              "original": "Visited by drivers on their way",
              "zh": "放排人路过时总会去看望；"
            },
            {
              "original": "They plant wild flowers upon it",
              "zh": "他们在坟上种下野花，"
            },
            {
              "original": "In the morning fair and fine.",
              "zh": "在明媚美好的清晨。"
            },
            {
              "original": "'Tis the grave of two young lovers",
              "zh": "那是两个年轻恋人的坟墓，"
            },
            {
              "original": "From the river in the pines.",
              "zh": "来自松林中的那条河。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  }
,
  "farewell-angelina::Pauvre Ruteboeuf": {
    "album": "Farewell, Angelina",
    "album_year": 1965,
    "title": "Pauvre Ruteboeuf",
    "category": "C",
    "songwriters": [
      "Léo Ferré",
      "Rutebeuf (poem)"
    ],
    "language": "fr",
    "theme_zh": "中世纪诗人哀叹朋友被风吹散、爱情已死、贫困与冬天步步紧逼，只剩对明天的微弱希望。",
    "interpretation_zh": "13世纪诗人吕特伯夫的原诗早已进入公有领域，但贝兹唱的是法国香颂大师莱奥·费雷1955年的谱曲改编：费雷从《吕特伯夫的哀歌》与《冬天的赌局》等诗中选取段落，改写成现代法语并谱曲。因此本站不全文翻译费雷版，只给逐段大意与法语歌词外链。歌中反复出现的风，既是冬天的寒风，也是时间本身——朋友、爱情、叶子都被它带走。贝兹用法语演唱，咬字清晰而克制，让七百年前的贫困与孤独听来毫无隔阂，结尾那点希望也因此格外珍贵。",
    "key_line_original": "Que sont mes amis devenus",
    "key_line_zh": "我的朋友们都到哪里去了？",
    "listening_note_zh": "留意风的意象每次回来时，贝兹的语气如何从追问变成认命。",
    "sources": [
      "https://fr.wikipedia.org/wiki/Pauvre_Rutebeuf",
      "https://en.wikipedia.org/wiki/Rutebeuf",
      "https://en.wikipedia.org/wiki/Farewell,_Angelina"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "诗人追问：那些曾与他亲近、被他深爱的朋友都去了哪里？他们凋零散去，他猜是被风带走了，并断言爱情已经死去。开场便是失去一切的哀叹。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "他说那些朋友是被风卷走的友谊，风曾在他门前呼啸，就这样把他们带走。风在这里既是自然之力，也是命运无情的象征，反复出现，挥之不去。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "时光让树木落叶，枝头再无一片叶子能不坠地；贫困从四面八方与他为敌，在冬天把他击倒。他甚至不愿讲述自己如何落到羞耻的地步、又是何种方式。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "开头的追问再次响起：朋友何在、爱情已死。重复不是修辞，而是困境的写照——问了又问，答案始终相同，只有风声作答，令人窒息。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "他说祸不单行，该来的不幸都已降临；上天给了他贫乏的才智、贫乏的记忆与微薄的收入，北风还直扑他的身体。粗俗而真实的一笔，让哀歌有了血肉。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "副歌之后只剩一句：对明天的希望，就是他的节日。在朋友、爱情与财产尽失之后，希望成了唯一的庆典，微弱却没有熄灭，仍在发光。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整法语歌词（维基百科法语条目，Léo Ferré 版）",
      "url": "https://fr.wikipedia.org/wiki/Pauvre_Rutebeuf",
      "provider": "Wikipedia (fr)",
      "version": "Léo Ferré (original artist)",
      "language": "fr",
      "notes": "已打开验证：法语条目 Pauvre Rutebeuf 载费雷版完整法语歌词，并说明其取材于吕特伯夫两首诗、经费雷改写。专辑拼作 Ruteboeuf，条目拼作 Rutebeuf。未找到 Shazam/Apple 琼版歌词直达页。"
    }
  }
,
  "farewell-angelina::Sagt Mir wo die Blumen sind": {
    "album": "Farewell, Angelina",
    "album_year": 1965,
    "title": "Sagt Mir wo die Blumen sind",
    "category": "C",
    "songwriters": [
      "Pete Seeger",
      "Max Colpet (German lyrics)"
    ],
    "language": "de",
    "theme_zh": "花、姑娘、男人、士兵、坟墓层层追问，战争的循环在德语演唱中更显沉重：人们何时才能明白？",
    "interpretation_zh": "这是皮特·西格《Where Have All the Flowers Gone?》的德语版。原曲1955年写成，后经乔·希克森补写成如今的循环结构；德语歌词一般归于马克斯·科尔佩特，玛莲娜·迪特里希1962年的演唱使其广为人知——本站版权普查时德语译者未署名，Shazam 等来源则标注科尔佩特，专辑本身只署西格，故此处并列并注明存疑。贝兹用德语唱这首反战歌，在1965年本身就是一种姿态：用曾经发动战争的语言，唱战争如何吞噬一代代人。她的演唱庄重缓慢，每句追问都像敲钟。",
    "key_line_original": "Wann wird man je verstehen?",
    "key_line_zh": "人们究竟何时才能明白？",
    "listening_note_zh": "听五轮追问如何首尾相接成环，最后一轮回到花时语气有何不同。",
    "sources": [
      "https://www.shazam.com/song/712077394/sagt-mir-wo-die-blumen-sind",
      "https://en.wikipedia.org/wiki/Max_Colpet",
      "https://en.wikipedia.org/wiki/Farewell,_Angelina"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "歌者问花都到哪里去了、发生了什么；原来姑娘们很快把花摘走了。随即是全歌的灵魂之问：人们究竟何时才能明白？天真的问题里藏着不祥，听众的笑意也随之收敛。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "接着问姑娘们去了哪里；原来男人们很快把她们带走了。追问的对象逐层推进，听众开始意识到这不是田园小调，而是一条通向战争的链条。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "再问男人们去了哪里；原来他们出发了，战争开始了。至此答案揭晓：花与姑娘的消失，最终都与男人们奔赴战场相连，链条至此完全显露出来。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "再问士兵们去了哪里；原来风正吹过他们的坟墓。没有凯旋，没有归来，只有坟头上的风，战争的代价被一句平静的画面说尽，无须渲染。"
      },
      {
        "label_zh": "第五节与回环",
        "meaning_zh": "最后问坟墓去了哪里；原来花在夏风中重新开放。于是问题回到开头的花，循环重新开始——若人们仍不明白，同样的悲剧还会重演，这正是反战歌的警告。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整德语歌词（Shazam，琼·贝兹版）",
      "url": "https://www.shazam.com/song/712077394/sagt-mir-wo-die-blumen-sind",
      "provider": "Shazam (Apple)",
      "version": "Joan Baez",
      "language": "de",
      "notes": "已打开验证：页面为 Sagt Mir Wo Die Blumen Sind - Joan Baez，载完整德语歌词；搜索结果标注词作者含 Max Colpet。页面现显示2025年重制版标题，歌词与1965年版一致。"
    }
  }
,
  "farewell-angelina::A Hard Rain's A-Gonna Fall": {
    "album": "Farewell, Angelina",
    "album_year": 1965,
    "title": "A Hard Rain's A-Gonna Fall",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "蓝眼睛的儿子走遍雾山、死海与墓园，带回关于暴力、饥饿与谎言的见闻，并誓言在暴雨来临前把一切说出来。",
    "interpretation_zh": "迪伦1962年写下这首歌，常被与古巴导弹危机及核战阴影联系起来，但歌词的野心远不止于时事：它借用传统民谣《Lord Randall》的问答形式，把整个时代的苦难装进五轮追问。贝兹1965年的版本长达七分半钟，是全碟的压轴与高峰；电吉他与低音提琴衬托下，她以近乎圣歌的平稳唱出末日图景，不煽情、不退缩。最后一节从见证转为行动——回去、讲述、歌唱——也正是贝兹本人一生的写照。",
    "key_line_original": "it's a hard rain's a-gonna fall",
    "key_line_zh": "一场暴雨即将落下。",
    "listening_note_zh": "听五轮问答的累积感：每轮副歌回来时，分量都比上一轮更重。",
    "sources": [
      "https://www.bobdylan.com/songs/hard-rains-gonna-fall",
      "https://en.wikipedia.org/wiki/Farewell,_Angelina",
      "https://www.qobuz.com/us-en/album/farewell-angelina-joan-baez/0015707970150"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节：去过哪里",
        "meaning_zh": "母亲般的声音追问蓝眼睛的儿子去过哪里；他说自己跌跌撞撞走过雾气弥漫的群山、弯曲的公路、悲伤的森林与死寂的海洋，甚至深入墓园之口。旅程一开始就带着死亡气息。"
      },
      {
        "label_zh": "第二节：看见什么",
        "meaning_zh": "他看见被野狼围困的新生儿、无人行走的钻石公路、滴血的黑枝、锤子流血的人们、被水淹没的白梯、舌头断裂的言说者，以及孩童手中的枪与利剑。所见皆是暴力与失语。"
      },
      {
        "label_zh": "第三节：听见什么",
        "meaning_zh": "他听见雷声警告、能淹没世界的巨浪、鼓手燃烧的双手、无人倾听的低语、挨饿者与大笑者、死在沟渠里的诗人，以及小丑在巷中哭泣。世界在喧嚣中彼此隔绝。"
      },
      {
        "label_zh": "第四节：遇见谁",
        "meaning_zh": "他遇见死马旁的孩子、遛黑狗的白人、身体燃烧的女子、递给他彩虹的女孩、为爱受伤的人与满怀仇恨的人。苦难与微光并存，彩虹是全歌少有的希望象征。"
      },
      {
        "label_zh": "第五节：将要做什么",
        "meaning_zh": "他说要在暴雨落下前回去，走进最深的黑森林，那里人很多却双手空空，毒药污染水源，家园与监狱相连。他要把所见所闻讲述、思考、说出并歌唱，直到沉入海洋为止。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Bob Dylan 官方站，作者版）",
      "url": "https://www.bobdylan.com/songs/hard-rains-gonna-fall",
      "provider": "Bob Dylan official site",
      "version": "Bob Dylan (songwriter)",
      "language": "en",
      "notes": "已打开验证：官方站页面标题为 A Hard Rain's A-Gonna Fall，载完整英文歌词及版权行。"
    }
  }
,
  "noel::O Come, O Come, Emmanuel": {
    "album": "Noël",
    "album_year": 1966,
    "title": "O Come, O Come, Emmanuel",
    "category": "A",
    "songwriters": [
      "Traditional",
      "John Mason Neale (English translation)"
    ],
    "language": "en",
    "theme_zh": "被掳的以色列在幽暗中呼唤以马内利来临，副歌以“欢喜”回应长久的等待。",
    "interpretation_zh": "这首将临期颂歌源于中世纪拉丁文“大对经”，以智慧、晨星、大卫之钥等称号逐一呼唤基督；现行曲调多与15世纪法国方济各会曲调相连。John Mason Neale于1851年前后译成英文，卒于1866年，译文已入公有领域。歌中以色列的被掳既指古代流亡，也成为一切在黑暗中等待拯救者的形象。贝兹以它开场，先把整张专辑定在肃穆、克制的将临期气氛里，而非节日的热闹。",
    "key_line_original": "Rejoice! Rejoice! Emmanuel shall come to thee, O Israel.",
    "key_line_zh": "欢喜吧！欢喜吧！以色列啊，以马内利必来到你这里。",
    "listening_note_zh": "听副歌的“Rejoice”如何不张扬地抬起，像黑暗中先亮起的一点光。",
    "sources": [
      "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "拉丁圣诗源于中世纪将临期大对经，Neale英译（卒1866）为公有领域文本，本站据此译成中文。",
      "verse_selection_note_zh": "以下译 commonly sung 的五节（以马内利、智慧、晨星、大卫之钥、列国所慕）；另有版本节数与次序不同，不声称与录音逐节完全一致。",
      "source_url": "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "O come, O come, Emmanuel,",
              "zh": "来吧，来吧，以马内利，"
            },
            {
              "original": "And ransom captive Israel,",
              "zh": "救赎被掳的以色列，"
            },
            {
              "original": "That mourns in lonely exile here,",
              "zh": "他们在此孤单流亡、哀哭，"
            },
            {
              "original": "Until the Son of God appear.",
              "zh": "直到神的儿子显现。"
            },
            {
              "original": "Rejoice! Rejoice! Emmanuel",
              "zh": "欢喜吧！欢喜吧！以马内利"
            },
            {
              "original": "Shall come to thee, O Israel.",
              "zh": "必来到你这里，以色列啊。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "O come, Thou Wisdom from on high,",
              "zh": "来吧，你这从高天而来的智慧，"
            },
            {
              "original": "Who orderest all things mightily;",
              "zh": "你以大能安排万事；"
            },
            {
              "original": "To us the path of knowledge show,",
              "zh": "向我们指示知识的道路，"
            },
            {
              "original": "And teach us in her ways to go.",
              "zh": "教我们行在她的道中。"
            },
            {
              "original": "Rejoice! Rejoice! Emmanuel",
              "zh": "欢喜吧！欢喜吧！以马内利"
            },
            {
              "original": "Shall come to thee, O Israel.",
              "zh": "必来到你这里，以色列啊。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "O come, Thou Dayspring, come and cheer",
              "zh": "来吧，你这晨光，来安慰"
            },
            {
              "original": "Our spirits by Thine advent here;",
              "zh": "我们因你降临而振奋的心灵；"
            },
            {
              "original": "Disperse the gloomy clouds of night,",
              "zh": "驱散黑夜阴沉的云雾，"
            },
            {
              "original": "And death's dark shadows put to flight.",
              "zh": "使死亡的幽暗阴影逃遁。"
            },
            {
              "original": "Rejoice! Rejoice! Emmanuel",
              "zh": "欢喜吧！欢喜吧！以马内利"
            },
            {
              "original": "Shall come to thee, O Israel.",
              "zh": "必来到你这里，以色列啊。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "O come, Thou Key of David, come,",
              "zh": "来吧，你这大卫的钥匙，来吧，"
            },
            {
              "original": "And open wide our heavenly home;",
              "zh": "敞开我们天上的家乡；"
            },
            {
              "original": "Make safe the way that leads on high,",
              "zh": "使通往高天的道路平安，"
            },
            {
              "original": "And close the path to misery.",
              "zh": "关闭通往苦难的小径。"
            },
            {
              "original": "Rejoice! Rejoice! Emmanuel",
              "zh": "欢喜吧！欢喜吧！以马内利"
            },
            {
              "original": "Shall come to thee, O Israel.",
              "zh": "必来到你这里，以色列啊。"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "O come, Desire of nations, bind",
              "zh": "来吧，列国所慕慕的，"
            },
            {
              "original": "All peoples in one heart and mind;",
              "zh": "将万民结为一心一意；"
            },
            {
              "original": "Bid envy, strife and quarrels cease;",
              "zh": "叫嫉妒、纷争与吵闹止息；"
            },
            {
              "original": "Fill the whole world with heaven's peace.",
              "zh": "以天上的平安充满全世界。"
            },
            {
              "original": "Rejoice! Rejoice! Emmanuel",
              "zh": "欢喜吧！欢喜吧！以马内利"
            },
            {
              "original": "Shall come to thee, O Israel.",
              "zh": "必来到你这里，以色列啊。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  }
,
  "noel::Coventry Carol": {
    "album": "Noël",
    "album_year": 1966,
    "title": "Coventry Carol",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "伯利恒的母亲们唱着摇篮曲，哀悼希律王下令屠杀的婴孩。",
    "interpretation_zh": "这首16世纪英国颂歌出自考文垂的神秘剧《裁缝与剪工》，剧中妇女在得知希律要杀婴孩后唱起这首“摇篮曲”。它表面是哄睡，实则是预先的挽歌：姐妹们彼此提醒，孩子将被夺走。副歌的“lully, lullay”是摇篮声，也是哭声。贝兹把它放在开场之后，使圣诞叙事一开始就带着暴力与哀伤，这正是《Noël》拒绝甜腻的底色——降生与屠杀同夜发生。",
    "key_line_original": "Bye bye, lully, lullay",
    "key_line_zh": "睡吧，睡吧，啦啦，啦啦。",
    "listening_note_zh": "留意摇篮曲的柔和与歌词的残酷之间的落差。",
    "sources": [
      "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "16世纪英国传统颂歌，源于考文垂神秘剧，文本已入公有领域。",
      "verse_selection_note_zh": "以下译通行的三节加副歌。",
      "source_url": "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "sections": [
        {
          "heading_zh": "副歌",
          "lines": [
            {
              "original": "Lully, lullay, thou little tiny child,",
              "zh": "啦啦，啦啦，你这小小的婴孩，"
            },
            {
              "original": "Bye bye, lully, lullay.",
              "zh": "睡吧，睡吧，啦啦，啦啦。"
            }
          ]
        },
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "O sisters too, how may we do,",
              "zh": "啊，姐妹们，我们该怎么办，"
            },
            {
              "original": "For to preserve this day",
              "zh": "才能保全这一天——"
            },
            {
              "original": "This poor youngling for whom we sing,",
              "zh": "这可怜的幼童，我们为他歌唱，"
            },
            {
              "original": "Bye bye, lully, lullay.",
              "zh": "睡吧，睡吧，啦啦，啦啦。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Herod the king, in his raging,",
              "zh": "希律王在他的狂怒中，"
            },
            {
              "original": "Charged he hath this day",
              "zh": "今日下令，"
            },
            {
              "original": "His men of might, in his own sight,",
              "zh": "叫他手下的勇士在他眼前"
            },
            {
              "original": "All young children to slay.",
              "zh": "杀尽所有幼童。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "That woe is me, poor child for thee,",
              "zh": "我真悲伤，可怜的孩子，为你悲伤，"
            },
            {
              "original": "And ever morn and day",
              "zh": "每一个清晨与白昼，"
            },
            {
              "original": "For thy parting neither say nor sing,",
              "zh": "因你的离去，我无话可说、无歌可唱，"
            },
            {
              "original": "Bye bye, lully, lullay.",
              "zh": "睡吧，睡吧，啦啦，啦啦。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  }
,
  "noel::Good King Wenceslas": {
    "album": "Noël",
    "album_year": 1966,
    "title": "Good King Wenceslas",
    "category": "A",
    "songwriters": [
      "John Mason Neale",
      "Traditional (tune)"
    ],
    "language": "instrumental",
    "theme_zh": "（器乐间奏）好国王文策斯拉斯在雪夜出门救济穷人，侍童踏着他的脚印前行。",
    "interpretation_zh": "本曲在原版LP上是仅约27秒的器乐间奏，贝兹并未演唱；以下中文译文是供对照的颂歌文本。歌词由John Mason Neale（卒1866）1853年写成，套用13世纪春季曲调，讲述10世纪波希米亚公爵文策斯拉斯在圣斯德望日（12月26日）雪夜探访穷人的传说。侍童怕冷，国王叫他踏着自己的脚印走，脚印里竟有余温——慈善在此不是施舍的姿态，而是亲自走在前面。短短的器乐像一页插图，点到为止。",
    "key_line_original": "Mark my footsteps, good my page; tread thou in them boldly.",
    "key_line_zh": "好侍童，看我的脚印，大胆踏着它们走。",
    "listening_note_zh": "只有短短一段旋律，不妨对照歌词想象雪夜的脚步。",
    "sources": [
      "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "Neale歌词1853年刊、卒1866，曲调传统，公有领域。贝兹版为器乐，未演唱此词。",
      "verse_selection_note_zh": "以下译完整通行的五节。",
      "source_url": "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Good King Wenceslas looked out on the Feast of Stephen,",
              "zh": "好国王文策斯拉斯在圣斯德望日向外望，"
            },
            {
              "original": "When the snow lay round about, deep and crisp and even;",
              "zh": "四周积雪深厚、干硬而平整；"
            },
            {
              "original": "Brightly shone the moon that night, though the frost was cruel,",
              "zh": "那夜月亮明亮，严霜却刺骨，"
            },
            {
              "original": "When a poor man came in sight, gathering winter fuel.",
              "zh": "一个穷人出现在眼前，正在拾取冬日的柴火。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "“Hither, page, and stand by me, if thou know'st it, telling,",
              "zh": "“侍童，过来站在我身边，你若知道就告诉我，"
            },
            {
              "original": "Yonder peasant, who is he? Where and what his dwelling?”",
              "zh": "那边那个农夫是谁？他住在哪里、境况如何？”"
            },
            {
              "original": "“Sire, he lives a good league hence, underneath the mountain;",
              "zh": "“陛下，他住在好几里外，山脚之下；"
            },
            {
              "original": "Right against the forest fence, by Saint Agnes' fountain.”",
              "zh": "正对着森林的篱笆，靠着圣阿格尼丝泉。”"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "“Bring me flesh, and bring me wine, bring me pine logs hither:",
              "zh": "“给我拿肉来，拿酒来，把松木柴拿来："
            },
            {
              "original": "Thou and I will see him dine, when we bear them thither.”",
              "zh": "你我把这些送去，看他吃上一餐。”"
            },
            {
              "original": "Page and monarch, forth they went, forth they went together;",
              "zh": "侍童与国王一同出发，一同出发；"
            },
            {
              "original": "Through the rude wind's wild lament and the bitter weather.",
              "zh": "穿过狂风的呼啸与严寒的天气。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "“Sire, the night is darker now, and the wind blows stronger;",
              "zh": "“陛下，夜更黑了，风吹得更猛；"
            },
            {
              "original": "Fails my heart, I know not how; I can go no longer.”",
              "zh": "我心里发慌，不知如何是好，我再也走不动了。”"
            },
            {
              "original": "“Mark my footsteps, good my page; tread thou in them boldly:",
              "zh": "“好侍童，看我的脚印，大胆踏着它们走："
            },
            {
              "original": "Thou shalt find the winter's rage freeze thy blood less coldly.”",
              "zh": "你会发现冬日的狂怒不那么冻彻你的血了。”"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "In his master's steps he trod, where the snow lay dinted;",
              "zh": "他踏着主人的脚印，雪上留下了凹痕；"
            },
            {
              "original": "Heat was in the very sod which the Saint had printed.",
              "zh": "圣人踏过的土地里竟有热气。"
            },
            {
              "original": "Therefore, Christian men, be sure, wealth or rank possessing,",
              "zh": "所以，基督徒们要确信，无论拥有财富或地位，"
            },
            {
              "original": "Ye who now will bless the poor, shall yourselves find blessing.",
              "zh": "你们若肯祝福穷人，自己也必蒙祝福。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  }
,
  "noel::The Little Drummer Boy": {
    "album": "Noël",
    "album_year": 1966,
    "title": "The Little Drummer Boy",
    "category": "C",
    "songwriters": [
      "Katherine Kennicott Davis",
      "Henry Onorati",
      "Harry Simeone"
    ],
    "language": "en",
    "theme_zh": "贫穷的小鼓手无礼可献，只能为圣婴打鼓，换来他的微笑。",
    "interpretation_zh": "这首歌由Katherine Kennicott Davis于1941年写成，原题《Carol of the Drum》，1958年经Harry Simeone合唱团唱红，Onorati与Simeone列名共同作者，仍在版权保护期内。故事把东方博士的献礼改写成孩子的视角：别人带贵重礼物，他只有一面鼓。它的动人之处不在贫穷被美化，而在“尽我所能”被接纳——玛利亚点头，牛羊打拍子，圣婴微笑。贝兹的版本克制而庄重，鼓声像心跳。",
    "key_line_original": "I played my best for Him",
    "key_line_zh": "我为他尽力演奏了。",
    "listening_note_zh": "听鼓点的重复如何从怯生生变成坚定。",
    "sources": [
      "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "https://en.wikipedia.org/wiki/The_Little_Drummer_Boy?oldid=756187793"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "有人叫他去看新生的君王，人们带着最好的礼物去献上，为要尊荣他。拟声的鼓声贯穿全曲，既是孩子的乐器，也是他全部的语言。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他对圣婴说：我也是个穷孩子，没有配得上君王的礼物；我可以为你打鼓吗？请求里有自卑，也有孩子式的直截了当。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "玛利亚点头应允，牛和羊为他打拍子；他为圣婴打鼓，尽了全力。最后圣婴向他微笑——他和他的鼓，被接纳了。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "暂无正规歌词页（Apple Music专辑页兜底）",
      "url": "https://music.apple.com/us/album/no%C3%ABl-bonus-track-version/712149800",
      "provider": "Apple Music",
      "version": "Joan Baez（专辑页兜底）",
      "language": "en",
      "notes": "未找到可信的Shazam/Apple琼版歌词直达页；已打开验证Apple Music《Noël》专辑页（1966，23首）。上站请标注为专辑页而非歌词页，勿链来历不明的歌词站。"
    }
  }
,
  "noel::I Wonder as I Wander": {
    "album": "Noël",
    "album_year": 1966,
    "title": "I Wonder as I Wander",
    "category": "C",
    "songwriters": [
      "John Jacob Niles"
    ],
    "language": "en",
    "theme_zh": "流浪者在星空下思量：救主为何为像你我这样卑微的人降生受死。",
    "interpretation_zh": "1933年，民歌采集者John Jacob Niles在北卡罗来纳州Murphy听少女Annie Morgan唱了一段阿巴拉契亚传统片段，他据此扩展成三节、完成旋律，1934年发表；因此底层是传统片段，成歌却属Niles的改编创作，仍受保护。歌词用山地口语（on'ry即ordinary的讹音，意为卑微平凡）发问：他本是君王，要什么都可以有，却生在牛棚里。贝兹的高音与长笛相伴，冷冽如冬夜星空。",
    "key_line_original": "For poor on'ry people like you and like I",
    "key_line_zh": "为像你我这样卑微平凡的人。",
    "listening_note_zh": "留意每节末尾回到同一句发问，像走路时反复想起的心事。",
    "sources": [
      "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "我在星空下流浪思量：救主耶稣为何降世受死，为像你我这样卑微平凡的人？我边走边想，问题没有答案，只有夜空。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "玛利亚在牛棚里生下耶稣，身边有博士、农夫和牧羊人；高天之上星光坠落，唤醒了历代的应许。卑微的出生与宏大的应许同框。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "若耶稣想要任何小东西——天上的星、飞翔的鸟、天使的歌唱——他本都可以拥有，因为他是君王。他却选择了贫寒，这正是歌者不解之处。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "暂无正规歌词页（Apple Music专辑页兜底）",
      "url": "https://music.apple.com/us/album/no%C3%ABl-bonus-track-version/712149800",
      "provider": "Apple Music",
      "version": "Joan Baez（专辑页兜底）",
      "language": "en",
      "notes": "未找到可信的Shazam/Apple琼版歌词直达页；已打开验证Apple Music《Noël》专辑页。上站标注为专辑页兜底。"
    }
  }
,
  "noel::Bring a Torch, Jeanette, Isabella": {
    "album": "Noël",
    "album_year": 1966,
    "title": "Bring a Torch, Jeanette, Isabella",
    "category": "A",
    "songwriters": [
      "Traditional (French)"
    ],
    "language": "instrumental",
    "theme_zh": "（器乐间奏）少女们举着火把跑去马槽看圣婴，又怕吵醒他而放轻脚步。",
    "interpretation_zh": "本曲在原版LP上是约38秒的器乐间奏，贝兹并未演唱。原歌是17世纪法国普罗旺斯颂歌《Un flambeau, Jeannette, Isabelle》，本为舞蹈曲，后填入圣诞词：珍妮特与伊莎贝拉举火把去看圣婴，兴奋又怕惊醒他。英文译词常用Edward Caswall（卒1878）的版本。以下按法语原词译出，供聆听时对照——火把的光与“轻声些”的叮咛，是这首小曲的全部画面。",
    "key_line_original": "Un flambeau, Jeannette, Isabelle",
    "key_line_zh": "一支火把，珍妮特，伊莎贝拉。",
    "listening_note_zh": "短小的间奏像火把在夜里晃过，听它的轻快步伐。",
    "sources": [
      "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "法国传统颂歌，法语原词已入公有领域；贝兹版为器乐。英文Caswall译词（卒1878）亦为公版，此处据法语原文译。",
      "verse_selection_note_zh": "以下译通行的四节法语原词，副歌每节后重复。",
      "source_url": "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Un flambeau, Jeannette, Isabelle,",
              "zh": "一支火把，珍妮特，伊莎贝拉，"
            },
            {
              "original": "Un flambeau, courons au berceau!",
              "zh": "一支火把，我们跑向摇篮！"
            },
            {
              "original": "C'est Jésus, bonnes gens du hameau,",
              "zh": "那是耶稣，村里的好人们，"
            },
            {
              "original": "Le Christ est né, Marie appelle.",
              "zh": "基督诞生了，玛利亚在呼唤。"
            },
            {
              "original": "Ah! que la mère est belle,",
              "zh": "啊！母亲多么美丽，"
            },
            {
              "original": "Ah! que l'enfant est beau!",
              "zh": "啊！孩子多么俊秀！"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "C'est à Bethléem dans une étable",
              "zh": "就在伯利恒的一间马厩里，"
            },
            {
              "original": "Que Jésus naquit cette nuit;",
              "zh": "耶稣今夜诞生；"
            },
            {
              "original": "L'âne et le bœuf, de leur haleine,",
              "zh": "驴和牛用它们的气息，"
            },
            {
              "original": "L'ont réchauffé toute la nuit.",
              "zh": "整夜为他取暖。"
            },
            {
              "original": "Ah! que la mère est belle,",
              "zh": "啊！母亲多么美丽，"
            },
            {
              "original": "Ah! que l'enfant est beau!",
              "zh": "啊！孩子多么俊秀！"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Approchez, mais doucement,",
              "zh": "走近些，但要轻手轻脚，"
            },
            {
              "original": "Que le bruit ne l'éveille;",
              "zh": "别让声响惊醒他；"
            },
            {
              "original": "Il dort, il rêve en souriant,",
              "zh": "他睡着了，微笑着做梦，"
            },
            {
              "original": "Sa mère le veille.",
              "zh": "母亲守在他身旁。"
            },
            {
              "original": "Ah! que la mère est belle,",
              "zh": "啊！母亲多么美丽，"
            },
            {
              "original": "Ah! que l'enfant est beau!",
              "zh": "啊！孩子多么俊秀！"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "Taisez-vous, l'un et l'autre,",
              "zh": "你们都安静下来，"
            },
            {
              "original": "Au moindre bruit Jésus s'éveille;",
              "zh": "稍有声响耶稣就会醒；"
            },
            {
              "original": "Chut! chut! il dort à merveille,",
              "zh": "嘘！嘘！他睡得正香，"
            },
            {
              "original": "Sa mère le veille.",
              "zh": "母亲守在他身旁。"
            },
            {
              "original": "Ah! que la mère est belle,",
              "zh": "啊！母亲多么美丽，"
            },
            {
              "original": "Ah! que l'enfant est beau!",
              "zh": "啊！孩子多么俊秀！"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  }
,
  "noel::Down in Yon Forest": {
    "album": "Noël",
    "album_year": 1966,
    "title": "Down in Yon Forest",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "森林深处有一座大厅与一张床，紫袍、鲜血、荆棘与月光层层叠成圣婴降生与受难的预象。",
    "interpretation_zh": "这首英格兰传统颂歌与中世纪《圣体颂》（Corpus Christi Carol）同源，1908年由Ralph Vaughan Williams等人在德比郡Castle­ton采录。歌词像一幅逐层打开的祭坛画：大厅、床、圣母跪过的石头、半是水半是血的洪流、自降生起便开花的荆棘、床上明亮的月。降生与十字架在此重叠，圣诞夜已预示受难。副歌“我爱我主耶稣胜过一切”反复出现，如钟声。贝兹唱得幽深，是全辑最神秘的一首。",
    "key_line_original": "And I love my Lord Jesus above anything.",
    "key_line_zh": "我爱我主耶稣，胜过一切。",
    "listening_note_zh": "听每节同一句副歌如何像天堂的钟声一再敲响。",
    "sources": [
      "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "https://en.wikipedia.org/wiki/Down_in_Yon_Forest"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "英国传统颂歌，Vaughan Williams等人1908年采录的Derbyshire文本，公有领域。",
      "verse_selection_note_zh": "以下译通行的六节；另有Niles采录的阿巴拉契亚异文（副歌不同），此处不用。",
      "source_url": "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Down in yon forest there stands a hall:",
              "zh": "在那边的森林里矗立着一座大厅："
            },
            {
              "original": "The bells of Paradise I heard them ring:",
              "zh": "我听见天堂的钟声敲响："
            },
            {
              "original": "It's covered all over with purple and pall",
              "zh": "大厅遍覆紫色与丧帷，"
            },
            {
              "original": "And I love my Lord Jesus above anything.",
              "zh": "我爱我主耶稣，胜过一切。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "In that hall there stands a bed:",
              "zh": "大厅里放着一张床："
            },
            {
              "original": "The bells of Paradise I heard them ring:",
              "zh": "我听见天堂的钟声敲响："
            },
            {
              "original": "It's covered all over with scarlet so red:",
              "zh": "床上遍覆鲜红的猩红，"
            },
            {
              "original": "And I love my Lord Jesus above anything.",
              "zh": "我爱我主耶稣，胜过一切。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "At the bed-side there lies a stone:",
              "zh": "床边有一块石头："
            },
            {
              "original": "The bells of Paradise I heard them ring:",
              "zh": "我听见天堂的钟声敲响："
            },
            {
              "original": "Which the sweet Virgin Mary knelt upon:",
              "zh": "温柔的童贞玛利亚曾跪在上面："
            },
            {
              "original": "And I love my Lord Jesus above anything.",
              "zh": "我爱我主耶稣，胜过一切。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "Under that bed there runs a flood:",
              "zh": "床下奔流着一道洪水："
            },
            {
              "original": "The bells of Paradise I heard them ring:",
              "zh": "我听见天堂的钟声敲响："
            },
            {
              "original": "The one half runs water, the other runs blood:",
              "zh": "一半流的是水，一半流的是血："
            },
            {
              "original": "And I love my Lord Jesus above anything.",
              "zh": "我爱我主耶稣，胜过一切。"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "At the bed's foot there grows a thorn:",
              "zh": "床脚长着一株荆棘："
            },
            {
              "original": "The bells of Paradise I heard them ring:",
              "zh": "我听见天堂的钟声敲响："
            },
            {
              "original": "Which ever blows blossom since he was born:",
              "zh": "自他降生以来，它一直开花："
            },
            {
              "original": "And I love my Lord Jesus above anything.",
              "zh": "我爱我主耶稣，胜过一切。"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "Over that bed the moon shines bright:",
              "zh": "床的上方月亮明亮地照着："
            },
            {
              "original": "The bells of Paradise I heard them ring:",
              "zh": "我听见天堂的钟声敲响："
            },
            {
              "original": "Denoting our Saviour was born this night:",
              "zh": "表明我们的救主今夜降生："
            },
            {
              "original": "And I love my Lord Jesus above anything.",
              "zh": "我爱我主耶稣，胜过一切。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  }
,
  "noel::The Carol of the Birds": {
    "album": "Noël",
    "album_year": 1966,
    "title": "The Carol of the Birds",
    "category": "A",
    "songwriters": [
      "Traditional (Catalan)"
    ],
    "language": "en",
    "theme_zh": "东方星升起，群鸟从远方飞来，以歌声宣告圣婴降生、死亡已被战胜。",
    "interpretation_zh": "加泰罗尼亚传统颂歌《El cant dels ocells》（群鸟之歌）原词长达十余节，鹰、麻雀、夜莺、鹪鹩等几十种鸟轮番歌唱；大提琴家Pablo Casals以器乐版使它闻名世界，称它为加泰罗尼亚的灵魂，贝兹在专辑中将此曲献给Casals。她唱的是英文缩译本，译者未能核实、不能确认已入公有领域，故本站不刊载该英文译词，改据加泰罗尼亚语原词（传统文本，公有领域）译成中文，内容与她所唱大意对应而节数更全。",
    "key_line_original": "Jesús és nat, per treure'ns de pecat",
    "key_line_zh": "耶稣诞生了，为要救我们脱离罪。",
    "listening_note_zh": "听旋律如何像鸟群盘旋，哀婉而不悲伤。",
    "sources": [
      "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "https://en.wikipedia.org/wiki/El_cant_dels_ocells"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "加泰罗尼亚传统颂歌原词，公有领域。贝兹所唱英文缩译本译者未核实，故据加泰罗尼亚语原文译，并在此明示差异。",
      "verse_selection_note_zh": "原词十余节，以下译 commonly sung 的前六节（群鸟、鹰、麻雀、朱顶雀、夜莺、鹪鹩与金丝雀）；贝兹英文版只取其中意象缩唱。",
      "source_url": "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Al veure despuntar el major lluminar",
              "zh": "看见最大的光升起，"
            },
            {
              "original": "en la nit més ditxosa,",
              "zh": "在这最蒙福的夜里，"
            },
            {
              "original": "els ocellets cantant, a festejar-lo van",
              "zh": "小鸟们歌唱着，前去庆贺他，"
            },
            {
              "original": "amb sa veu melindrosa.",
              "zh": "用它们娇柔的嗓音。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "L'àguila imperial se'n vola cel adalt,",
              "zh": "帝鹰飞上高空，"
            },
            {
              "original": "cantant amb melodia,",
              "zh": "以旋律歌唱，"
            },
            {
              "original": "dient: Jesús és nat, per treure'ns de pecat",
              "zh": "说：耶稣诞生了，为救我们脱离罪，"
            },
            {
              "original": "i dar-nos alegria.",
              "zh": "并赐我们喜乐。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Respon-li lo pardal: Avui, nit de Nadal,",
              "zh": "麻雀回应它：今天，圣诞之夜，"
            },
            {
              "original": "és nit de gran contento!",
              "zh": "是极大喜乐的夜！"
            },
            {
              "original": "El verdum i el lluer diuen cantant, també:",
              "zh": "绿金翅与黄雀也歌唱着说："
            },
            {
              "original": "Oh, quina alegria sento!",
              "zh": "啊，我感到多大的喜乐！"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "Cantava el passerell: Oh, que hermós i que bell",
              "zh": "朱顶雀唱道：啊，玛利亚的孩子"
            },
            {
              "original": "és l'infant de Maria!",
              "zh": "多么美丽、多么俊秀！"
            },
            {
              "original": "I li respon el tord: Vençuda n'és la mort,",
              "zh": "画眉回应它：死亡已被战胜，"
            },
            {
              "original": "ja naix la vida mia!",
              "zh": "我的生命已经诞生！"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "Refila el rossinyol: És més bonic que el sol",
              "zh": "夜莺婉转歌唱：他比太阳更美，"
            },
            {
              "original": "més brillant que una estrella!",
              "zh": "比星星更明亮！"
            },
            {
              "original": "La cotxa i el bitxac festegen al manyac",
              "zh": "红尾鸲与石䳭庆贺那小小的婴孩，"
            },
            {
              "original": "i a sa Mare donzella.",
              "zh": "和他童贞的母亲。"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "Cantava el reietó per glòria del Senyor,",
              "zh": "鹪鹩为荣耀主而歌唱，"
            },
            {
              "original": "inflant amb biçarria;",
              "zh": "神气地鼓起羽毛；"
            },
            {
              "original": "el canari segueix: llur música pareix",
              "zh": "金丝雀随之歌唱：它们的音乐仿佛"
            },
            {
              "original": "del Cel gran melodia.",
              "zh": "天上宏大的旋律。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  }
,
  "noel::Angels We Have Heard on High": {
    "album": "Noël",
    "album_year": 1966,
    "title": "Angels We Have Heard on High",
    "category": "A",
    "songwriters": [
      "Traditional (French)"
    ],
    "language": "instrumental",
    "theme_zh": "（器乐间奏）天使在高天歌唱，牧羊人彼此相问：为何这般欢欣？",
    "interpretation_zh": "本曲在原版LP上是约1分20秒的器乐间奏，贝兹并未演唱。原歌是法国传统颂歌《Les anges dans nos campagnes》（天使在我们的田野上），副歌的“Gloria in excelsis Deo”是拉丁文“荣耀归于至高之处的神”。英文词常归于James Chadwick主教（卒1882）一系的19世纪译本。以下据通行的英文公版文本译出；那段著名的“Gloria”旋律一音多转，正是天使歌声盘旋的形象，器乐版听来尤为清楚。",
    "key_line_original": "Gloria in excelsis Deo",
    "key_line_zh": "荣耀归于至高之处的神。",
    "listening_note_zh": "听“Gloria”长长的旋律线如何盘旋升降。",
    "sources": [
      "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "法国传统颂歌，英文19世纪译本（Chadwick一系，卒1882）为公有领域；贝兹版为器乐。",
      "verse_selection_note_zh": "以下译通行的三节。",
      "source_url": "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Angels we have heard on high",
              "zh": "我们听见天使在高天"
            },
            {
              "original": "Sweetly singing o'er the plains,",
              "zh": "甜美地在平原上歌唱，"
            },
            {
              "original": "And the mountains in reply",
              "zh": "群山回应着，"
            },
            {
              "original": "Echoing their joyous strains.",
              "zh": "回荡他们喜乐的歌声。"
            },
            {
              "original": "Gloria in excelsis Deo.",
              "zh": "荣耀归于至高之处的神。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Shepherds, why this jubilee?",
              "zh": "牧羊人，为何这般欢庆？"
            },
            {
              "original": "Why your joyous strains prolong?",
              "zh": "为何你们喜乐的歌声绵延不止？"
            },
            {
              "original": "What the gladsome tidings be",
              "zh": "那令人欢喜的信息是什么，"
            },
            {
              "original": "Which inspire your heavenly song?",
              "zh": "竟激发你们天上的歌？"
            },
            {
              "original": "Gloria in excelsis Deo.",
              "zh": "荣耀归于至高之处的神。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Come to Bethlehem and see",
              "zh": "来伯利恒看吧，"
            },
            {
              "original": "Him whose birth the angels sing;",
              "zh": "看天使所歌唱其降生的那一位；"
            },
            {
              "original": "Come, adore on bended knee",
              "zh": "来，屈膝敬拜"
            },
            {
              "original": "Christ the Lord, the newborn King.",
              "zh": "基督我主，新生的君王。"
            },
            {
              "original": "Gloria in excelsis Deo.",
              "zh": "荣耀归于至高之处的神。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  }
,
  "noel::Ave Maria": {
    "album": "Noël",
    "album_year": 1966,
    "title": "Ave Maria",
    "category": "A",
    "songwriters": [
      "Franz Schubert",
      "Adam Storck (German text, after Walter Scott)"
    ],
    "language": "de",
    "theme_zh": "少女艾伦在荒野岩洞中向圣母祈祷，求她庇护自己与父亲安睡。",
    "interpretation_zh": "贝兹以德语演唱。舒伯特1825年的《艾伦的第三首歌》并非为拉丁文《圣母经》谱曲，而是为Walter Scott叙事诗《湖上夫人》中艾伦的祈祷谱曲，德语词由Adam Storck（卒1822）译自Scott（卒1832），两者皆为公有领域。后来人们把拉丁《圣母经》填进这段旋律，才有了婚礼上常见的版本；贝兹唱的是舒伯特原版的德语词。祈祷者是流亡中的少女，求的不是奇迹，只是安稳睡到天明。",
    "key_line_original": "O Mutter, hör ein bittend Kind!",
    "key_line_zh": "啊，母亲，听一个祈求的孩子！",
    "listening_note_zh": "听长长的旋律线如何托着祈祷，不急不迫。",
    "sources": [
      "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "https://en.wikipedia.org/wiki/Ellens_dritter_Gesang"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "Schubert（卒1828）1825年歌曲，Storck德语词（卒1822）译自Scott，公有领域。贝兹唱德语原版，非拉丁《圣母经》填词版。",
      "verse_selection_note_zh": "以下译完整的三节德语词。",
      "source_url": "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Ave Maria! Jungfrau mild,",
              "zh": "万福玛利亚！温柔的童贞女，"
            },
            {
              "original": "Erhöre einer Jungfrau Flehen,",
              "zh": "请听一个少女的祈求，"
            },
            {
              "original": "Aus diesem Felsen starr und wild",
              "zh": "从这僵硬荒凉的岩石中，"
            },
            {
              "original": "Soll mein Gebet zu dir hinwehen.",
              "zh": "愿我的祈祷飘向你。"
            },
            {
              "original": "Wir schlafen sicher bis zum Morgen,",
              "zh": "愿我们安稳睡到天明，"
            },
            {
              "original": "Ob Menschen noch so grausam sind.",
              "zh": "无论世人多么残酷。"
            },
            {
              "original": "O Jungfrau, sieh der Jungfrau Sorgen,",
              "zh": "啊，童贞女，看这少女的忧虑，"
            },
            {
              "original": "O Mutter, hör ein bittend Kind!",
              "zh": "啊，母亲，听一个祈求的孩子！"
            },
            {
              "original": "Ave Maria!",
              "zh": "万福玛利亚！"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Ave Maria! Unbefleckt!",
              "zh": "万福玛利亚！纯洁无瑕者！"
            },
            {
              "original": "Wenn wir auf diesen Fels hinsinken",
              "zh": "当我们在这岩石上沉沉睡去，"
            },
            {
              "original": "Zum Schlaf, und uns dein Schutz bedeckt,",
              "zh": "有你的庇护覆庇我们，"
            },
            {
              "original": "Wird weich der harte Fels uns dünken.",
              "zh": "坚硬的岩石也会显得柔软。"
            },
            {
              "original": "Du lächelst, Rosendüfte wehen",
              "zh": "你微笑着，玫瑰的芬芳飘散，"
            },
            {
              "original": "In dieser dumpfen Felsenkluft.",
              "zh": "在这阴暗的岩洞之中。"
            },
            {
              "original": "O Mutter, höre Kindes Flehen,",
              "zh": "啊，母亲，听孩子的祈求，"
            },
            {
              "original": "O Jungfrau, eine Jungfrau ruft!",
              "zh": "啊，童贞女，一个少女在呼唤！"
            },
            {
              "original": "Ave Maria!",
              "zh": "万福玛利亚！"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Ave Maria! Reine Magd!",
              "zh": "万福玛利亚！纯洁的侍女！"
            },
            {
              "original": "Der Erde und der Luft Dämonen,",
              "zh": "大地与空中的恶魔，"
            },
            {
              "original": "Von deines Auges Huld verjagt,",
              "zh": "被你眼中的恩慈驱散，"
            },
            {
              "original": "Sie können hier nicht bei uns wohnen.",
              "zh": "不能在此与我们同住。"
            },
            {
              "original": "Wir woll'n uns still dem Schicksal beugen,",
              "zh": "我们愿静静顺服命运，"
            },
            {
              "original": "Da uns dein heil'ger Trost anweht;",
              "zh": "因你圣洁的安慰轻拂我们；"
            },
            {
              "original": "Der Jungfrau wolle hold dich neigen,",
              "zh": "愿你仁慈地俯就这少女，"
            },
            {
              "original": "Dem Kind, das für den Vater fleht.",
              "zh": "俯就这为父亲祈求的孩子。"
            },
            {
              "original": "Ave Maria!",
              "zh": "万福玛利亚！"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  }
,
  "noel::Mary's Wandering": {
    "album": "Noël",
    "album_year": 1966,
    "title": "Mary's Wandering",
    "category": "D",
    "songwriters": [
      "Traditional (German)"
    ],
    "language": "de",
    "theme_zh": "玛利亚走遍大地寻找儿子，遇见圣彼得，得知他头戴荆棘冠、背负十字架。",
    "interpretation_zh": "专辑标注为德国传统歌曲，贝兹以德语演唱；它不是常被混淆的《Maria durch ein Dornwald ging》（玛利亚穿过荆棘林，那是怀着圣婴的将临期歌），而是《Maria ging aus wandern》一系、讲述受难的歌，英文本见于1928年《牛津颂歌集》作《Mary's Wandering》。其德语原词的年代与英文译者未能确切核实，故按待核实（D类）从严处理：本站只给逐节大意，不刊载完整原文，也未找到可信的正规歌词页。圣诞专辑里收一首受难歌，是贝兹的深意：摇篮通向十字架。",
    "key_line_original": "A crown of thorns He wore; a cross He also bore.",
    "key_line_zh": "他头戴荆棘冠，也背负着十字架。（英文本关键句）",
    "listening_note_zh": "听问答式的推进：母亲的每一问，都离真相更近一步。",
    "sources": [
      "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "https://hymnary.org/hymn/OBC1928/179"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "玛利亚出门远行，走遍大地，为要寻见她的儿子。歌一开始便是寻找，没有交代缘由，母亲的焦灼不言而喻。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "途中她遇见圣彼得，彼得神情悲伤地望着她。她问：你可曾看见我所爱的、我已失去的儿子？"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "彼得答道：我确实见过他，就在宫殿门口，他的境况极其悲惨。回答克制，却已预告了下文。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "玛利亚追问他头上戴着什么；彼得说：他戴着荆棘冠，也背负着十字架。寻找的终点不是重逢，而是受难的图景。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "歌回到开头的寻找：玛利亚仍要走遍大地寻见儿子。循环的结构让悲伤没有出口，也呼应圣母在十字架下的守望。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "暂无正规歌词页（Apple Music专辑页兜底）",
      "url": "https://music.apple.com/us/album/no%C3%ABl-bonus-track-version/712149800",
      "provider": "Apple Music",
      "version": "Joan Baez（专辑页兜底）",
      "language": "de",
      "notes": "未找到可信的德语原文正规歌词页（Shazam/Apple/Musixmatch/Genius均无琼版直达页）；已打开验证Apple Music《Noël》专辑页。上站标注为专辑页兜底，勿链来历不明的歌词站。"
    }
  }
,
  "noel::Deck the Halls": {
    "album": "Noël",
    "album_year": 1966,
    "title": "Deck the Halls",
    "category": "A",
    "songwriters": [
      "Traditional (Welsh tune)",
      "Thomas Oliphant (English lyrics)"
    ],
    "language": "instrumental",
    "theme_zh": "（器乐间奏）以冬青装点厅堂，唱起“Fa la la”，迎接新年。",
    "interpretation_zh": "本曲在原版LP上是约20秒的器乐间奏，贝兹并未演唱，也是全辑最轻快的一瞬。曲调源于威尔士传统歌《Nos Galan》（除夕），英文词由Thomas Oliphant（卒1895）于19世纪写成，公有领域。“Deck the halls with boughs of holly”是英国以常绿植物装点屋宇过冬的古俗，歌中唱的是新年将至、旧年将逝的欢庆。短短的长笛间奏像推开一扇窗，让肃穆的专辑透一口气。",
    "key_line_original": "Deck the halls with boughs of holly",
    "key_line_zh": "用冬青枝装点厅堂。",
    "listening_note_zh": "只有几秒钟的欢快，别错过它与前后曲目的反差。",
    "sources": [
      "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "威尔士传统曲调，Oliphant英文词（卒1895），公有领域；贝兹版为器乐。",
      "verse_selection_note_zh": "以下译通行的三节。",
      "source_url": "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Deck the halls with boughs of holly,",
              "zh": "用冬青枝装点厅堂，"
            },
            {
              "original": "Fa la la la la, la la la la.",
              "zh": "啦啦啦啦啦，啦啦啦啦。"
            },
            {
              "original": "'Tis the season to be jolly,",
              "zh": "这是欢庆的时节，"
            },
            {
              "original": "Fa la la la la, la la la la.",
              "zh": "啦啦啦啦啦，啦啦啦啦。"
            },
            {
              "original": "Don we now our gay apparel,",
              "zh": "我们穿上鲜艳的衣裳，"
            },
            {
              "original": "Fa la la, la la la, la la la.",
              "zh": "啦啦啦，啦啦啦，啦啦啦。"
            },
            {
              "original": "Troll the ancient Yuletide carol,",
              "zh": "唱起古老的圣诞颂歌，"
            },
            {
              "original": "Fa la la la la, la la la la.",
              "zh": "啦啦啦啦啦，啦啦啦啦。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "See the blazing Yule before us,",
              "zh": "看我们面前熊熊的圣诞柴火，"
            },
            {
              "original": "Fa la la la la, la la la la.",
              "zh": "啦啦啦啦啦，啦啦啦啦。"
            },
            {
              "original": "Strike the harp and join the chorus,",
              "zh": "拨动竖琴，加入合唱，"
            },
            {
              "original": "Fa la la la la, la la la la.",
              "zh": "啦啦啦啦啦，啦啦啦啦。"
            },
            {
              "original": "Follow me in merry measure,",
              "zh": "跟着我欢快的节拍，"
            },
            {
              "original": "Fa la la, la la la, la la la.",
              "zh": "啦啦啦，啦啦啦，啦啦啦。"
            },
            {
              "original": "While I tell of Yule-tide treasure,",
              "zh": "听我讲述圣诞时节的珍宝，"
            },
            {
              "original": "Fa la la la la, la la la la.",
              "zh": "啦啦啦啦啦，啦啦啦啦。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Fast away the old year passes,",
              "zh": "旧年飞快地逝去，"
            },
            {
              "original": "Fa la la la la, la la la la.",
              "zh": "啦啦啦啦啦，啦啦啦啦。"
            },
            {
              "original": "Hail the new, ye lads and lasses,",
              "zh": "小伙子姑娘们，迎接新年吧，"
            },
            {
              "original": "Fa la la la la, la la la la.",
              "zh": "啦啦啦啦啦，啦啦啦啦。"
            },
            {
              "original": "Sing we joyous all together,",
              "zh": "让我们一同欢唱，"
            },
            {
              "original": "Fa la la, la la la, la la la.",
              "zh": "啦啦啦，啦啦啦，啦啦啦。"
            },
            {
              "original": "Heedless of the wind and weather,",
              "zh": "不顾风雨如何，"
            },
            {
              "original": "Fa la la la la, la la la la.",
              "zh": "啦啦啦啦啦，啦啦啦啦。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  }
,
  "noel::Away in a Manger": {
    "album": "Noël",
    "album_year": 1966,
    "title": "Away in a Manger",
    "category": "A",
    "songwriters": [
      "Anonymous",
      "James Ramsey Murray"
    ],
    "language": "en",
    "theme_zh": "圣婴睡在马槽里无枕可依，孩子祈求他留在身边、护佑众孩童。",
    "interpretation_zh": "歌词佚名，1887年刊于美国，曲调由James Ramsey Murray（卒1905）所作，皆为公有领域；曾误传为马丁·路德所作，其实与路德无关。歌以孩子的口吻唱：星星俯视、牛鸣惊醒、圣婴不哭，结尾转为祈祷，求他亲近并祝福所有孩子。原版LP贝兹唱英文版，CD加赠曲另有法语版。她的演唱如摇篮曲般轻，配乐有鲁特琴与铃声，甜而不腻。",
    "key_line_original": "I love Thee, Lord Jesus; look down from the sky",
    "key_line_zh": "我爱你，主耶稣；请从天上俯视。",
    "listening_note_zh": "听铃声如何点缀摇篮的摇晃。",
    "sources": [
      "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "歌词佚名1887年刊，Murray曲调（卒1905），公有领域。贝兹原版唱英文，法语版为CD加赠曲。",
      "verse_selection_note_zh": "以下译通行的三节。",
      "source_url": "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Away in a manger, no crib for a bed,",
              "zh": "远在马槽里，没有摇篮作床，"
            },
            {
              "original": "The little Lord Jesus laid down His sweet head.",
              "zh": "小小的主耶稣安放他可爱的头。"
            },
            {
              "original": "The stars in the sky looked down where He lay,",
              "zh": "天上的星星俯视他躺卧之处，"
            },
            {
              "original": "The little Lord Jesus asleep on the hay.",
              "zh": "小小的主耶稣睡在干草上。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "The cattle are lowing, the poor baby wakes,",
              "zh": "牛群低鸣，可怜的婴孩醒来，"
            },
            {
              "original": "But little Lord Jesus, no crying He makes.",
              "zh": "但小小的主耶稣没有哭泣。"
            },
            {
              "original": "I love Thee, Lord Jesus; look down from the sky,",
              "zh": "我爱你，主耶稣；请从天上俯视，"
            },
            {
              "original": "And stay by my side until morning is nigh.",
              "zh": "留在我身边，直到清晨临近。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Be near me, Lord Jesus, I ask Thee to stay",
              "zh": "亲近我吧，主耶稣，我求你留下，"
            },
            {
              "original": "Close by me forever, and love me, I pray.",
              "zh": "永远在我身旁，爱我，我祈求。"
            },
            {
              "original": "Bless all the dear children in Thy tender care,",
              "zh": "祝福所有亲爱的孩子，在你温柔的看顾中，"
            },
            {
              "original": "And take us to heaven to live with Thee there.",
              "zh": "带我们到天堂，与你在那里同住。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  }
,
  "noel::Adeste Fidelis": {
    "album": "Noël",
    "album_year": 1966,
    "title": "Adeste Fidelis",
    "category": "A",
    "songwriters": [
      "Traditional",
      "John Francis Wade"
    ],
    "language": "instrumental",
    "theme_zh": "（器乐间奏）信众啊来吧，欢欣凯旋地来伯利恒朝拜新生的君王。",
    "interpretation_zh": "本曲在原版LP上是约47秒的器乐间奏，贝兹并未演唱。拉丁颂歌《Adeste Fideles》与John Francis Wade（卒1786）谱系相连，英文版即《O Come, All Ye Faithful》。以下按拉丁原文译出通行的四节：召集信众、伯利恒的婴孩、天使的歌唱、向道成肉身者致敬。器乐版省去了歌词，旋律本身已足够庄严，像队伍行进的步伐。",
    "key_line_original": "Venite adoremus Dominum",
    "key_line_zh": "来吧，让我们敬拜主。",
    "listening_note_zh": "听旋律的行进感，想象烛光队伍走向马槽。",
    "sources": [
      "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "拉丁圣诗，Wade谱系（卒1786），后增节为19世纪佚名，公有领域；贝兹版为器乐。",
      "verse_selection_note_zh": "以下译通行的四节拉丁原文。",
      "source_url": "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Adeste fideles, laeti triumphantes,",
              "zh": "来吧，信众们，欢欣凯旋地来，"
            },
            {
              "original": "Venite, venite in Bethlehem;",
              "zh": "来吧，来伯利恒；"
            },
            {
              "original": "Natum videte Regem angelorum:",
              "zh": "看那降生的、天使的君王："
            },
            {
              "original": "Venite adoremus, venite adoremus,",
              "zh": "来吧，让我们敬拜，来吧，让我们敬拜，"
            },
            {
              "original": "Venite adoremus Dominum.",
              "zh": "来吧，让我们敬拜主。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Deum de Deo, lumen de lumine,",
              "zh": "神出于神，光出于光，"
            },
            {
              "original": "Gestant puellae viscera;",
              "zh": "少女的腹中怀着他；"
            },
            {
              "original": "Deum verum, genitum, non factum:",
              "zh": "真神，是受生的，不是被造的："
            },
            {
              "original": "Venite adoremus, venite adoremus,",
              "zh": "来吧，让我们敬拜，来吧，让我们敬拜，"
            },
            {
              "original": "Venite adoremus Dominum.",
              "zh": "来吧，让我们敬拜主。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Cantet nunc io chorus angelorum;",
              "zh": "如今让天使的合唱团欢唱；"
            },
            {
              "original": "Cantet nunc aula caelestium:",
              "zh": "让天上的庭院歌唱："
            },
            {
              "original": "Gloria, gloria in excelsis Deo:",
              "zh": "荣耀，荣耀归于至高之处的神："
            },
            {
              "original": "Venite adoremus, venite adoremus,",
              "zh": "来吧，让我们敬拜，来吧，让我们敬拜，"
            },
            {
              "original": "Venite adoremus Dominum.",
              "zh": "来吧，让我们敬拜主。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "Ergo qui natus die hodierna,",
              "zh": "所以，你这今日降生的，"
            },
            {
              "original": "Iesu, tibi sit gloria,",
              "zh": "耶稣，愿荣耀归于你，"
            },
            {
              "original": "Patris aeterni Verbum caro factum:",
              "zh": "永恒之父的道成了肉身："
            },
            {
              "original": "Venite adoremus, venite adoremus,",
              "zh": "来吧，让我们敬拜，来吧，让我们敬拜，"
            },
            {
              "original": "Venite adoremus Dominum.",
              "zh": "来吧，让我们敬拜主。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  }
,
  "noel::Cantique de Noël (O Holy Night)": {
    "album": "Noël",
    "album_year": 1966,
    "title": "Cantique de Noël (O Holy Night)",
    "category": "A",
    "songwriters": [
      "Adolphe Adam",
      "Placide Cappeau (French lyrics)"
    ],
    "language": "de",
    "theme_zh": "午夜时分，救主降临，奴隶的锁链被打破，众人站起来歌唱得救。",
    "interpretation_zh": "贝兹以德语演唱此曲（Apple Music专辑说明与曲目标注均为德语版），但德语译者未能核实、不能确认已入公有领域，故本站不刊载德语译词，改据法语原词译成中文：Placide Cappeau（卒1877）1847年作词、Adolphe Adam（卒1856）作曲，皆为公有领域。法语原词比英文版（Dwight译，卒1893）更激进：救主打破一切锁链、奴隶成为弟兄。贝兹的德语演唱庄严克制，高潮处不炫技。",
    "key_line_original": "Le Rédempteur a brisé toute entrave",
    "key_line_zh": "救主已打破一切锁链。（法语原词关键句）",
    "listening_note_zh": "听副歌“救主在此”的呼喊如何层层推进。",
    "sources": [
      "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "https://en.wikipedia.org/wiki/O_Holy_Night"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "Cappeau法语原词1847年（卒1877）、Adam作曲（卒1856），公有领域。贝兹唱德语版，德语译者未核实，故据法语原文译并明示。",
      "verse_selection_note_zh": "以下译法语原词完整的三节。",
      "source_url": "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Minuit! Chrétiens, c'est l'heure solennelle",
              "zh": "午夜！基督徒们，这是庄严的时刻，"
            },
            {
              "original": "Où l'homme Dieu descendit jusqu'à nous,",
              "zh": "神人降临到我们中间，"
            },
            {
              "original": "Pour effacer la tache originelle",
              "zh": "为抹去原罪的污点，"
            },
            {
              "original": "Et de son père arrêter le courroux:",
              "zh": "止息他父的怒气："
            },
            {
              "original": "Le monde entier tressaille d'espérance",
              "zh": "全世界因希望而颤动，"
            },
            {
              "original": "A cette nuit qui lui donne un sauveur",
              "zh": "在这赐给它一位救主的夜里。"
            },
            {
              "original": "Peuple à genoux, attends ta délivrance",
              "zh": "众人啊，跪下等待你的拯救，"
            },
            {
              "original": "Noël! Noël! Voici le Rédempteur!",
              "zh": "圣诞！圣诞！救主在此！"
            },
            {
              "original": "Noël! Noël! Voici le Rédempteur!",
              "zh": "圣诞！圣诞！救主在此！"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "De notre foi que la lumière ardente",
              "zh": "愿我们信仰的炽热光芒"
            },
            {
              "original": "Nous guide tous au berceau de l'enfant",
              "zh": "引导我们众人到婴孩的摇篮前，"
            },
            {
              "original": "Comme autrefois, une étoile brillante",
              "zh": "如同从前，一颗明亮的星"
            },
            {
              "original": "Y conduisit les chefs de l'Orient",
              "zh": "引导东方的君王到那里。"
            },
            {
              "original": "Le Roi des Rois naît dans une humble crèche,",
              "zh": "万王之王生在卑微的马槽里，"
            },
            {
              "original": "Puissants du jour fiers de votre grandeur,",
              "zh": "今日的权贵啊，你们以伟大自夸，"
            },
            {
              "original": "A votre orgueil c'est de là qu'un Dieu prêche,",
              "zh": "神正从那里向你们的骄傲宣讲，"
            },
            {
              "original": "Courbez vos fronts devant le Rédempteur!",
              "zh": "在救主面前低下你们的头！"
            },
            {
              "original": "Courbez vos fronts devant le Rédempteur!",
              "zh": "在救主面前低下你们的头！"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Le Rédempteur a brisé toute entrave:",
              "zh": "救主已打破一切锁链："
            },
            {
              "original": "La terre est libre et le ciel est ouvert",
              "zh": "大地自由了，天也敞开了，"
            },
            {
              "original": "Il voit un frère où n'était qu'un esclave",
              "zh": "他看见弟兄，在原先只有奴隶之处，"
            },
            {
              "original": "L'amour unit ceux qu'enchaînait le fer,",
              "zh": "爱联合了曾被铁链捆绑的人。"
            },
            {
              "original": "Qui lui dira notre reconnaissance?",
              "zh": "谁来向他诉说我们的感恩？"
            },
            {
              "original": "C'est pour nous tous qu'il naît, qu'il souffre et meurt:",
              "zh": "他为我们众人而生、受苦、死去："
            },
            {
              "original": "Peuple, debout! chante ta délivrance,",
              "zh": "众人啊，站起来！歌唱你的拯救，"
            },
            {
              "original": "Noël! Noël! chantons le Rédempteur!",
              "zh": "圣诞！圣诞！让我们歌唱救主！"
            },
            {
              "original": "Noël! Noël! chantons le Rédempteur!",
              "zh": "圣诞！圣诞！让我们歌唱救主！"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  }
,
  "noel::What Child Is This": {
    "album": "Noël",
    "album_year": 1966,
    "title": "What Child Is This",
    "category": "A",
    "songwriters": [
      "William Chatterton Dix",
      "Traditional (Greensleeves tune)"
    ],
    "language": "en",
    "theme_zh": "玛利亚怀中安睡的婴孩是谁？天使歌唱、牧羊人守望，他是君王基督。",
    "interpretation_zh": "歌词由William Chatterton Dix（卒1898）1865年写成，套用传统曲调《Greensleeves》，公有领域。全歌以问答推进：这孩子是谁？为何睡在牲口槽中？为何钉子与矛已在等候？降生与受难再次同框，最后一节转为献礼的呼召——带来乳香、没药与黄金。贝兹的版本节奏较明快，古典吉他与长笛相伴，是全辑少有的轻盈时刻，却不失庄重。",
    "key_line_original": "This, this is Christ the King",
    "key_line_zh": "这，这就是君王基督。",
    "listening_note_zh": "听《Greensleeves》旋律在圣诞词下如何焕然一新。",
    "sources": [
      "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "Dix歌词1865年（卒1898），Greensleeves传统曲调，公有领域。",
      "verse_selection_note_zh": "以下译通行的三节。",
      "source_url": "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "What child is this, who, laid to rest,",
              "zh": "这孩子是谁，安睡在"
            },
            {
              "original": "On Mary's lap is sleeping?",
              "zh": "玛利亚的怀中？"
            },
            {
              "original": "Whom angels greet with anthems sweet,",
              "zh": "天使以甜美的颂歌迎候他，"
            },
            {
              "original": "While shepherds watch are keeping?",
              "zh": "牧羊人在一旁守望。"
            },
            {
              "original": "This, this is Christ the King,",
              "zh": "这，这就是君王基督，"
            },
            {
              "original": "Whom shepherds guard and angels sing;",
              "zh": "牧羊人守护他，天使为他歌唱；"
            },
            {
              "original": "Haste, haste to bring Him laud,",
              "zh": "快，快来向他献上赞美，"
            },
            {
              "original": "The Babe, the Son of Mary.",
              "zh": "这婴孩，玛利亚的儿子。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Why lies He in such mean estate,",
              "zh": "他为何躺在如此卑微之处，"
            },
            {
              "original": "Where ox and ass are feeding?",
              "zh": "在牛驴吃草的地方？"
            },
            {
              "original": "Good Christians, fear, for sinners here",
              "zh": "好基督徒们，要敬畏，因为罪人在此，"
            },
            {
              "original": "The silent Word is pleading.",
              "zh": "无声的道正在恳求。"
            },
            {
              "original": "Nails, spear shall pierce Him through,",
              "zh": "钉子与矛将刺穿他，"
            },
            {
              "original": "The cross be borne for me, for you;",
              "zh": "十字架为我、为你而背负；"
            },
            {
              "original": "Hail, hail the Word made flesh,",
              "zh": "欢呼，欢呼道成肉身，"
            },
            {
              "original": "The Babe, the Son of Mary.",
              "zh": "这婴孩，玛利亚的儿子。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "So bring Him incense, gold and myrrh,",
              "zh": "所以为他带来乳香、黄金与没药，"
            },
            {
              "original": "Come peasant, king, to own Him;",
              "zh": "农夫与君王都来承认他；"
            },
            {
              "original": "The King of kings salvation brings,",
              "zh": "万王之王带来救恩，"
            },
            {
              "original": "Let loving hearts enthrone Him.",
              "zh": "让爱心拥他为王。"
            },
            {
              "original": "Raise, raise the song on high,",
              "zh": "高高唱起这首歌，"
            },
            {
              "original": "The virgin sings her lullaby;",
              "zh": "童贞女唱着她的摇篮曲；"
            },
            {
              "original": "Joy, joy for Christ is born,",
              "zh": "喜乐，喜乐，因基督已降生，"
            },
            {
              "original": "The Babe, the Son of Mary.",
              "zh": "这婴孩，玛利亚的儿子。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  }
,
  "noel::Silent Night": {
    "album": "Noël",
    "album_year": 1966,
    "title": "Silent Night",
    "category": "A",
    "songwriters": [
      "Joseph Mohr",
      "Franz Xaver Gruber",
      "John Freeman Young (English translation)"
    ],
    "language": "en",
    "theme_zh": "平安夜，万籁俱寂，圣婴在天上的安宁中安睡，牧羊人听见天使报喜。",
    "interpretation_zh": "1818年圣诞夜，奥地利Oberndorf的Joseph Mohr神父（卒1848）作词、Franz Xaver Gruber（卒1863）作曲，因教堂风琴损坏而以吉他伴奏首唱。英文词由John Freeman Young（卒1885）1859年译自Mohr六节中的三节，公有领域。贝兹以英文版为专辑收尾，唱得极轻，如耳语。歌中没有喧闹的庆典，只有“睡在天上的安宁里”的重复——整张专辑的肃穆在此安静落地。",
    "key_line_original": "Sleep in heavenly peace",
    "key_line_zh": "睡在天上的安宁里。",
    "listening_note_zh": "听最后一句如何渐弱，像蜡烛熄灭前的光。",
    "sources": [
      "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "https://en.wikipedia.org/wiki/Silent_Night"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "Mohr词（卒1848）、Gruber曲（卒1863），Young英译（卒1885），公有领域。",
      "verse_selection_note_zh": "以下译Young英译通行的三节（Mohr原词共六节）。",
      "source_url": "https://en.wikipedia.org/wiki/No%C3%ABl_(Joan_Baez_album)",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Silent night, holy night,",
              "zh": "平安夜，圣洁的夜，"
            },
            {
              "original": "All is calm, all is bright",
              "zh": "万籁俱寂，光明照耀，"
            },
            {
              "original": "Round yon virgin mother and child.",
              "zh": "环绕着童贞母亲与婴孩。"
            },
            {
              "original": "Holy infant so tender and mild,",
              "zh": "圣婴如此温柔可亲，"
            },
            {
              "original": "Sleep in heavenly peace,",
              "zh": "睡在天上的安宁里，"
            },
            {
              "original": "Sleep in heavenly peace.",
              "zh": "睡在天上的安宁里。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Silent night, holy night,",
              "zh": "平安夜，圣洁的夜，"
            },
            {
              "original": "Shepherds quake at the sight;",
              "zh": "牧羊人见此景战兢；"
            },
            {
              "original": "Glories stream from heaven afar,",
              "zh": "荣耀从远天倾泻而下，"
            },
            {
              "original": "Heavenly hosts sing Alleluia;",
              "zh": "天军歌唱哈利路亚；"
            },
            {
              "original": "Christ the Saviour is born,",
              "zh": "救主基督已降生，"
            },
            {
              "original": "Christ the Saviour is born.",
              "zh": "救主基督已降生。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Silent night, holy night,",
              "zh": "平安夜，圣洁的夜，"
            },
            {
              "original": "Son of God, love's pure light,",
              "zh": "神的儿子，爱纯净的光，"
            },
            {
              "original": "Radiant beams from Thy holy face",
              "zh": "光芒从你圣洁的面容射出，"
            },
            {
              "original": "With the dawn of redeeming grace,",
              "zh": "伴着救赎恩典的黎明，"
            },
            {
              "original": "Jesus, Lord, at Thy birth,",
              "zh": "耶稣，我主，在你降生之时，"
            },
            {
              "original": "Jesus, Lord, at Thy birth.",
              "zh": "耶稣，我主，在你降生之时。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  }
,
  "joan::Be Not Too Hard": {
    "album": "Joan",
    "album_year": 1967,
    "title": "Be Not Too Hard",
    "category": "C",
    "songwriters": [
      "Donovan",
      "Christopher Logue (lyrics)"
    ],
    "language": "en",
    "theme_zh": "劝人不要苛责他人：人生短暂，没有什么是理所当然赐予人的，每个人都只能尽力而为。",
    "interpretation_zh": "开篇曲的词源于诗人Christopher Logue的诗，Donovan谱曲，后来也用于肯·洛奇的电影《Poor Cow》。它不是口号式的抗议，而是近乎箴言的宽容：买卖谋生、盲目赴死、说谎、心肠变硬，都被放回“人只能尽力应付”的尺度里衡量。1967年越南战争正酣，其中为不属于自己的东西盲目死去一句，在贝兹口中尤其刺耳。她唱得克制，像在提醒听众：谴责战争机器时，不要把普通人一并钉死。",
    "key_line_original": "be not too hard, for life is short",
    "key_line_zh": "不要太苛刻，因为人生短暂。",
    "listening_note_zh": "留意她近乎吟诵的咬字，副歌式的重复不是煽情，而是把箴言一遍遍放轻。",
    "sources": [
      "http://en.wikipedia.org/wiki/Joan_(album)",
      "https://www.listeningsessions.ca/p/a-complete-unknown-and-baez-goes",
      "https://animazefestival.com/ken-remember-when-we-began-u-k-folk-icon-donovan-on-working-with-ken-loach-on-his-first-feature-film/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "先立总纲：不要太苛刻，因为人生短暂，没有什么东西是生来就赐给人的；即便一个人靠买卖度日，也不过是在尽力维持生活。判断他人之前，先承认生存本身的局促。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "接着把宽容推向更难处：有人盲目地为不属于自己的东西送命，有人说谎，有人的心有时硬得像石头。歌并不替这些行为开脱，只是不愿用单一的道德尺子把人压扁。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "收束回到死亡与醒悟：人很快会死去，许多人到后来比起初更明智；所以仍应少些苛责。重复的结尾把整首歌收成一句劝告，也为全碟的反战与悲悯定调。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "暂无正规单曲歌词页（Apple Music《Joan》专辑页兜底）",
      "url": "https://music.apple.com/us/album/joan-bonus-track-version/712134418",
      "provider": "Apple Music",
      "version": "Joan Baez album",
      "language": "en",
      "notes": "未找到可信的琼·贝兹版单曲歌词页，暂链 Apple Music《Joan》专辑页（已打开验证：Joan Baez，1967，14首含加值曲目）；上站时应标注为专辑页兜底，不要标成完整歌词页。"
    }
  }
,
  "joan::Eleanor Rigby": {
    "album": "Joan",
    "album_year": 1967,
    "title": "Eleanor Rigby",
    "category": "C",
    "songwriters": [
      "John Lennon",
      "Paul McCartney"
    ],
    "language": "en",
    "theme_zh": "两个孤独的人——拾米的埃莉诺与写无人聆听的布道的麦肯齐神父——在城市里彼此错过，死后也无人哀悼。",
    "interpretation_zh": "披头士1966年的原作以弦乐四重奏写现代孤独，贝兹次年翻唱时，Peter Schickele的管弦编配让它更像一首挽歌。埃莉诺在教堂里拾起婚礼剩下的米，麦肯齐神父夜里补袜子、写没人听的布道，两人最终在葬礼上相遇：一个埋葬另一个。歌反复追问所有孤独的人从哪里来、归于何处，却不给答案。贝兹清亮的嗓音去掉了原作的冷峻距离，把旁观变成了哀悼。",
    "key_line_original": "All the lonely people",
    "key_line_zh": "所有孤独的人啊。",
    "listening_note_zh": "听副歌每次回来时弦乐的推进，像人群涌过却没有人停下脚步。",
    "sources": [
      "http://en.wikipedia.org/wiki/Joan_(album)",
      "https://music.apple.com/us/song/eleanor-rigby/1441134125"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "埃莉诺在刚办过婚礼的教堂里拾米，活在梦里；她在窗边等待，戴着一副存放在门边罐子里的面孔。叙述者忍不住问：这副面孔究竟是为谁准备的？孤独先以日常细节出现。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "镜头拉开到所有孤独的人，反复追问他们从何而来、最终归于何处。问题没有答案，正是这首歌的寒意：城市里到处是人，却没有人真正被看见、被接纳。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "麦肯齐神父写着无人会听的布道，没人走近他；夜里他独自补袜子。他的孤独与埃莉诺互为镜像——一个守着教堂，一个守着信仰，两人都在为缺席的人忙碌。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "埃莉诺死去，葬礼上只有神父一人，他擦去手上的泥土，无人得救、无人哀悼。先前的问题再次响起，孤独从个人处境变成了整座城市的命运。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，披头士原唱版）",
      "url": "https://music.apple.com/us/song/eleanor-rigby/1441134125",
      "provider": "Apple Music",
      "version": "The Beatles (original)",
      "language": "en",
      "notes": "已打开验证：Eleanor Rigby by The Beatles，1966，时长2:08，页面标题标注 Song with Lyrics。未找到可信的琼版单曲歌词页，故链原唱版并须标注。"
    }
  }
,
  "joan::Turquoise": {
    "album": "Joan",
    "album_year": 1967,
    "title": "Turquoise",
    "category": "C",
    "songwriters": [
      "Donovan"
    ],
    "language": "en",
    "theme_zh": "一首写给贝兹本人的情歌：爱慕者把心比作玻璃，请她轻拿轻放，也提醒她慎选所爱之人。",
    "interpretation_zh": "Donovan自称这首歌写的是他当时爱慕的朋友琼·贝兹，1965年先以单曲发行，贝兹在《Joan》中亲自唱回，成了全碟最私密的互文。歌里没有占有欲，只有小心翼翼的托付：微笑如海鸥翅膀上的阳光，眼睛如静默落在身上，心是玻璃做的。末节他说自己在几日之间尝到了精髓，又劝她慎选爱人，因为对方可能不懂珍惜。由被写的人来唱，警告便带上了自知之明。",
    "key_line_original": "Take care with my heart, oh darling, she's made of glass",
    "key_line_zh": "小心我的心，亲爱的，它是玻璃做的。",
    "listening_note_zh": "听竖琴与圆号如何把歌托得像水面，贝兹唱“玻璃”时几乎不着力。",
    "sources": [
      "http://en.wikipedia.org/wiki/Joan_(album)",
      "https://en.wikipedia.org/wiki/Turquoise_(song)",
      "https://www.shazam.com/song/1436284172/turquoise"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "她的微笑像海鸥翅膀上的阳光，树叶在她身后起舞；叙述者请她像握一朵花那样握住自己的手，并小心那颗玻璃做的心。爱慕从一开始就带着易碎感。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "她的目光如静默落在他身上，她起身时鸟儿停止歌唱；他请她骑稳那匹仙马、飞得小心些，免得跌落。赞美里藏着不安：越是轻盈，越怕坠落。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他在粉彩色的落日天空里徘徊，眼耳与心都绷到极致，自认在短短几日里尝到了精髓。最后他劝她慎选所爱之人，因为那个人可能根本不懂她。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Donovan原唱版）",
      "url": "https://www.shazam.com/song/1436284172/turquoise",
      "provider": "Shazam",
      "version": "Donovan (original)",
      "language": "en",
      "notes": "已打开验证：Turquoise - Donovan，页面含完整英文歌词，作者Donovan。未找到可信的琼版单曲歌词页，故链原唱版并须标注；琼版个别词句与原唱略有出入。"
    }
  }
,
  "joan::La Colombe (The Dove)": {
    "album": "Joan",
    "album_year": 1967,
    "title": "La Colombe (The Dove)",
    "category": "C",
    "songwriters": [
      "Jacques Brel",
      "Alasdair Clayre (English translation)"
    ],
    "language": "en",
    "theme_zh": "年轻士兵被号声与列车送往战场，和平之鸽折断翅膀；人们不再歌唱爱情，而是来杀死鸽子。",
    "interpretation_zh": "Jacques Brel 1959年的法语原作常被联系到阿尔及利亚战争中被征召的法国青年；贝兹在《Joan》中唱的是Alasdair Clayre的英译版（Judy Collins此前也录过这一英译），因此本站按英文演唱理解，法语原作只作背景。歌以一连串“为什么”发问：号声、操练、命令、列车、欢送的人群，最后都指向同一件事——童年必须死去。副歌里鸽子折翼，是和平与纯真一并被战争没收的意象。",
    "key_line_original": "We're here to kill the dove",
    "key_line_zh": "我们来这里，是为了杀死鸽子。",
    "listening_note_zh": "五分多钟里听编配如何像葬礼行进，副歌每次回来都更沉重。",
    "sources": [
      "http://en.wikipedia.org/wiki/Joan_(album)",
      "https://en.wikipedia.org/wiki/Alasdair_Clayre",
      "https://www.allmusic.com/artist/jacques-brel-mn0000121590",
      "https://collectingbrel.com/2019/02/04/jacques-brel-la-valse-a-mille-temps/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "号声为何哭泣，成队的年轻人为何操练、为何等在列车旁去杀人也被杀？命令粗哑，机车呻吟着把所有人拖向一场大屠杀。开场全是疑问，答案却已在画面里。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "鸽子折断了翅膀，于是再没有爱情的歌；人们不是来歌唱的，而是来杀死鸽子的。和平的象征被亲手毁掉，副歌把战争的目的说得赤裸而残酷。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "为何必须迎来童年死去的时刻，为何欢送的人群又唱又哭、亲人彼此告别？歌把出征写成一场集体葬礼，青春在上车之前就已经被宣告结束。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "号声、操练与列车的画面再次回旋，副歌也随之重现，仿佛这台机器不会停下。贝兹的演唱让质问不变成呐喊，而是持续不断的哀悼。这一重复本身就是控诉。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "暂无正规单曲歌词页（Apple Music《Joan》专辑页兜底）",
      "url": "https://music.apple.com/us/album/joan-bonus-track-version/712134418",
      "provider": "Apple Music",
      "version": "Joan Baez album",
      "language": "en",
      "notes": "已确认贝兹唱的是Alasdair Clayre英译版（英文演唱），法语为Brel原作。未找到可信的琼版英文歌词单曲页，暂链 Apple Music《Joan》专辑页兜底（已打开验证）；不要链法语歌词页冒充她所唱的版本。"
    }
  }
,
  "joan::Dangling Conversation": {
    "album": "Joan",
    "album_year": 1967,
    "title": "Dangling Conversation",
    "category": "C",
    "songwriters": [
      "Paul Simon"
    ],
    "language": "en",
    "theme_zh": "一对恋人坐在午后房间里喝咖啡、读各自的诗人，谈话悬而未决，亲密只剩下影子。",
    "interpretation_zh": "Paul Simon 1966年为Simon & Garfunkel写的歌，题名在《Joan》上省去了定冠词。她读Emily Dickinson，他读Robert Frost，连书签都在丈量彼此失去的东西——文学趣味成了疏离的度量衡。歌最痛处不在争吵，而在礼貌：谈的都是“要紧事”，却句句悬空；他吻到的只是她的影子，握不到她的手。贝兹的独唱去掉了和声的陪伴，房间显得更空。",
    "key_line_original": "You're a stranger now unto me",
    "key_line_zh": "如今你对我已是陌生人。",
    "listening_note_zh": "听她处理“悬着的谈话”时的停顿，像话说到一半就落了空。",
    "sources": [
      "http://en.wikipedia.org/wiki/Joan_(album)",
      "https://mays.tamu.edu/news/2022/11/03/dangling-conversations/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "午后将尽，阳光透过蕾丝窗帘，影子漫过房间；两人坐着喝咖啡，沉浸在冷漠里，像岸边的空贝壳，只听见远处海浪般的谈话与敷衍的叹息划定生活的边界。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "她读狄金森，他读弗罗斯特，书签标记着各自读到的地方，也丈量着已经失去的东西。两人像一首写坏的诗，诗句不在节奏上，对句不押韵，错拍地走着。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他们谈着看似要紧的问题，房间却渐渐暗淡；他只能吻她的影子，感受不到她的手。她已成为陌生人，迷失在悬而未决的谈话与表面的叹息之中。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "暂无正规单曲歌词页（Apple Music《Joan》专辑页兜底）",
      "url": "https://music.apple.com/us/album/joan-bonus-track-version/712134418",
      "provider": "Apple Music",
      "version": "Joan Baez album",
      "language": "en",
      "notes": "未找到可信的琼·贝兹版单曲歌词页，暂链 Apple Music《Joan》专辑页（已打开验证：Joan Baez，1967，14首含加值曲目）；上站时应标注为专辑页兜底，不要标成完整歌词页。"
    }
  }
,
  "joan::The Lady Came from Baltimore": {
    "album": "Joan",
    "album_year": 1967,
    "title": "The Lady Came from Baltimore",
    "category": "C",
    "songwriters": [
      "Tim Hardin"
    ],
    "language": "en",
    "theme_zh": "一个本想抢劫富家小姐的穷小子爱上了她，最终什么也没偷走，只娶了她。",
    "interpretation_zh": "Tim Hardin把自己的婚姻写进了歌里：妻子Susan出身巴尔的摩富裕家庭，家人不认可这段关系，歌中的Susan Moore与读法律的父亲都由此而来。叙述者自陈是去偷钱、抢戒指的，却爱上了小姐，空手而归——“空手”成了全歌的笑点与真心。贝兹以女性嗓音唱男性自白，距离感让故事更像一则民间小品：阶级的高墙挡得住强盗，挡不住爱情。",
    "key_line_original": "Then I fell in love with the lady",
    "key_line_zh": "然后我爱上了那位小姐。",
    "listening_note_zh": "全碟最轻快的一首，听副歌“空手而归”时的自嘲笑意。",
    "sources": [
      "http://en.wikipedia.org/wiki/Joan_(album)",
      "https://en.wikipedia.org/wiki/The_Lady_Came_from_Baltimore",
      "https://www.shazam.com/song/1120262815/the-lady-came-from-baltimore"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "小姐从巴尔的摩来，浑身蕾丝，不知道叙述者贫穷，也没见过他的住处。他本是去偷她的钱、抢她的戒指逃走的，却爱上了她，结果什么也没带走。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "小姐名叫Susan Moore，父亲是读法律的人；她不知道他贫穷、活在法律之外。父亲说他是贼、不是为爱娶她，她却坚信他是真心。副歌再次点明他空手而归。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "她家宅外有高墙防贼，她却从没想过他正是冲着财物而来。信任与算计对照之下，爱情显得格外天真，也正是这份天真救了两个人。这一对照正是全歌的机锋所在。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Billy Forest翻唱版）",
      "url": "https://www.shazam.com/song/1120262815/the-lady-came-from-baltimore",
      "provider": "Shazam",
      "version": "Billy Forest (cover)",
      "language": "en",
      "notes": "已打开验证：页面含完整英文歌词，标注Written by Tim Hardin，但演唱者为Billy Forest（1997），非琼版亦非Hardin原唱；上站须如实标注版本。个别词句与琼版略有出入。"
    }
  }
,
  "joan::North": {
    "album": "Joan",
    "album_year": 1967,
    "title": "North",
    "category": "C",
    "songwriters": [
      "Joan Baez",
      "Nina Dusheck (lyrics)"
    ],
    "language": "en",
    "theme_zh": "外界已是春天，心里却仍是冬天；她要向北去寻找那个曾是她的春夏的人。",
    "interpretation_zh": "这是贝兹在《Joan》上两首自作曲之一，词由Nina Dusheck所写，Apple Music的专辑评介称之为“令人心痛的失恋之歌”。歌只有三节，意象却很完整：冰柱挂过的地方花在摇曳，鸟群北飞、丁香在月夜里飘香，唯独她的心没有春天。方向感是全歌的引擎——鸟向北，她也向北，心像被风吹的鸟被春天派往明亮的北方。找不到人，便不休息。",
    "key_line_original": "It's always winter without you",
    "key_line_zh": "没有你，永远是冬天。",
    "listening_note_zh": "听三节之间季节意象的推进，从静止的冬天到出发的决心。",
    "sources": [
      "http://en.wikipedia.org/wiki/Joan_(album)",
      "https://music.apple.com/us/album/joan-bonus-track-version/712134418"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "曾经挂冰柱的地方，如今花朵摇曳，她的心里却没有春天。对方曾是她的春天、也是她的夏天；没有那个人，季节便停在冬天，复苏只发生在身外。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "鸟群向北飞，丁香盛开，夜里香气漫进月光下的房间。她再次想起对方曾带来的春夏，于是决定也向北去寻找，把思念变成一次出发。思念由此有了明确的方向。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "她的心像一只被风吹的鸟，被春天派往明亮的北方。她对那个人说：你仍是我的春夏，在找到你之前，我不会休息。结尾是誓言，不是安慰。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "暂无正规单曲歌词页（Apple Music《Joan》专辑页兜底）",
      "url": "https://music.apple.com/us/album/joan-bonus-track-version/712134418",
      "provider": "Apple Music",
      "version": "Joan Baez album",
      "language": "en",
      "notes": "未找到可信的琼·贝兹版单曲歌词页，暂链 Apple Music《Joan》专辑页（已打开验证：Joan Baez，1967，14首含加值曲目）；上站时应标注为专辑页兜底，不要标成完整歌词页。"
    }
  }
,
  "joan::Children of Darkness": {
    "album": "Joan",
    "album_year": 1967,
    "title": "Children of Darkness",
    "category": "B",
    "songwriters": [
      "Richard Fariña"
    ],
    "language": "en",
    "theme_zh": "在理性之光熄灭、海上燃火的混乱年代，一对“黑暗之子”彼此伸手，相依为命。",
    "interpretation_zh": "作者Richard Fariña是贝兹的妹夫，1966年死于摩托车事故；贝兹录这首歌是向他致意，唱片上还题献给他在卡梅尔谷的朋友们。歌中的“黑暗之子”是被骄傲国度猎食的一代人：他们曾在春天的风里自由漫游，如今夏日的微风却缠着阴森的设计。爱在这里不是浪漫装饰，而是乱世中的结盟——正因为战争高涨，才更需要彼此的陪伴与手。",
    "key_line_original": "For we are the children of darkness",
    "key_line_zh": "因为我们是黑暗之子。",
    "listening_note_zh": "听管乐编配如何把挽歌与情歌叠在一起，像为亡者也为生者而唱。",
    "sources": [
      "http://en.wikipedia.org/wiki/Joan_(album)",
      "https://mimiandrichardfarina.com/dedications.html"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "现在正是需要爱与陪伴的时候：理性之光正在熄灭，海面上燃着火焰。在这个混乱的年代，叙述者自称是狂野孤独的孩子、愤怒者之子，在战争高涨时向对方伸出手。"
      },
      {
        "label_zh": "副歌式段落",
        "meaning_zh": "他们是黑暗之子，是一个骄傲国度的猎物。这一句把私人情歌推向一代人的处境：黑暗既是时代给的，也是他们共同的身份，因此更要彼此守望。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他曾自由地在春日心绪的风里漫游，云朵甜得像丁香酒；如今夏日的微风为何缠上了阴森的设计？回望越明亮，越显得当下被战争与恐惧改写。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "歌回到开头的呼唤：现在正是需要爱与陪伴的时候。重复不是原地打转，而是确认——在理性失效、火光照海的年代，相依是仅剩的抵抗方式。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "暂无正规单曲歌词页（Apple Music《Joan》专辑页兜底）",
      "url": "https://music.apple.com/us/album/joan-bonus-track-version/712134418",
      "provider": "Apple Music",
      "version": "Joan Baez album",
      "language": "en",
      "notes": "分类B：中国著作权期限可能已过、美国仍受保护，按受保护歌曲处理。未找到可信的琼版单曲歌词页，暂链 Apple Music《Joan》专辑页兜底（已打开验证）。"
    }
  }
,
  "joan::The Greenwood Side": {
    "album": "Joan",
    "album_year": 1967,
    "title": "The Greenwood Side",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "未婚生子的女子在绿林中害死双生子、假装少女回家，孩子们的亡魂回来宣判她七年又七年的赎罪。",
    "interpretation_zh": "这是Child民谣第20号《The Cruel Mother》谱系，全碟最长的一首，贝兹唱了十余节，副歌里玫瑰与椴树的意象在苏格兰版本中常见。故事残酷，但民谣的重点不在猎奇，而在审判：母亲事后许诺面包、葡萄酒与丝绸，孩子们逐项驳回——你们活着时什么都没得到。七年飞鸟、七年游鱼、七年钟声、七年地狱守门，是民间信仰里的赎罪阶梯。贝兹唱得如圣歌，越平静越令人不寒而栗。",
    "key_line_original": "Seven years a fowl in the woods",
    "key_line_zh": "七年做林中的飞鸟。",
    "listening_note_zh": "留意每节副歌的升起与落下，像钟声一下下敲在叙事上。",
    "sources": [
      "http://www.contemplator.com/child/variant20.html",
      "https://en.wikipedia.org/wiki/The_Cruel_Mother",
      "http://en.wikipedia.org/wiki/Joan_(album)"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统民谣，Child民谣第20号《The Cruel Mother》谱系，别名《The Greenwood Side》《Fine Flowers in the Valley》等，18世纪已有片段记录，版本众多。内容涉及杀婴叙事，译文忠实但不渲染细节。",
      "verse_selection_note_zh": "以下译Child所收I版（Buchan《Ballads of the North of Scotland》谱系，副歌为玫瑰与椴树，与贝兹演唱的副歌意象相近）共十七节；贝兹录音节次有删减、措辞有异，其他版本另有小刀、墓穴、天堂地狱等节，不声称与录音逐字一致。",
      "source_url": "http://www.contemplator.com/child/variant20.html",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "The minister's daughter of New York,",
              "zh": "纽约牧师的女儿，"
            },
            {
              "original": "Hey wi the rose and the lindie, O",
              "zh": "嘿，玫瑰与椴树啊，"
            },
            {
              "original": "Has faen in love wi her father's clerk.",
              "zh": "爱上了她父亲的文书。"
            },
            {
              "original": "Alone by the green burn sidie, O",
              "zh": "独自在青青溪水边啊。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "She courted him six years and a day,",
              "zh": "她与他相恋六年又一天，"
            },
            {
              "original": "At length her belly did her betray.",
              "zh": "终于，她的身孕出卖了她。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "She did her down to the greenwood gang,",
              "zh": "她走进那片绿林，"
            },
            {
              "original": "To spend awa a while o her time.",
              "zh": "去度过她的一段时光。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "She lent her back unto a thorn,",
              "zh": "她把背靠在一棵荆棘上，"
            },
            {
              "original": "And she's got her twa bonny boys born.",
              "zh": "生下了两个漂亮的男孩。"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "She's taen the ribbons frae her hair,",
              "zh": "她取下发间的丝带，"
            },
            {
              "original": "Bound their bodyes fast and sair.",
              "zh": "把他们的身子紧紧捆住。"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "She's put them aneath a marble stane.",
              "zh": "她把他们放在一块大理石下，"
            },
            {
              "original": "Thinking a maiden to gae hame.",
              "zh": "想着自己还能以少女之身回家。"
            }
          ]
        },
        {
          "heading_zh": "第七节",
          "lines": [
            {
              "original": "Looking oer her castle wa,",
              "zh": "她望向城堡的墙外，"
            },
            {
              "original": "She spied her bonny boys at the ha.",
              "zh": "看见她漂亮的男孩在玩球。"
            }
          ]
        },
        {
          "heading_zh": "第八节",
          "lines": [
            {
              "original": "'O bonny babies, if ye worn mine,",
              "zh": "“啊，漂亮的宝贝，要是你们是我的，"
            },
            {
              "original": "I woud feed you with the white bread and wine.",
              "zh": "我会喂你们白面包和葡萄酒。"
            }
          ]
        },
        {
          "heading_zh": "第九节",
          "lines": [
            {
              "original": "'I woud feed you wi the ferra cow's milk,",
              "zh": "“我会喂你们母牛的奶，"
            },
            {
              "original": "And dress you in the finest silk.'",
              "zh": "给你们穿最精美的丝绸。”"
            }
          ]
        },
        {
          "heading_zh": "第十节",
          "lines": [
            {
              "original": "'O cruel mother, when we were thine,",
              "zh": "“啊，残忍的母亲，当我们是你的孩子时，"
            },
            {
              "original": "We saw none of your bread and wine.",
              "zh": "我们没见过你的面包和葡萄酒。"
            }
          ]
        },
        {
          "heading_zh": "第十一节",
          "lines": [
            {
              "original": "'We saw none of your ferra cow's milk,",
              "zh": "“我们没见过母牛的奶，"
            },
            {
              "original": "Nor worn we of your finest silk.'",
              "zh": "也没穿过你最精美的丝绸。”"
            }
          ]
        },
        {
          "heading_zh": "第十二节",
          "lines": [
            {
              "original": "'O bonny babies, can ye tell me,",
              "zh": "“啊，漂亮的宝贝，你们能告诉我，"
            },
            {
              "original": "What sort of death for you I must die?'",
              "zh": "为了你们，我必须怎样死去吗？”"
            }
          ]
        },
        {
          "heading_zh": "第十三节",
          "lines": [
            {
              "original": "'Yes, cruel mother, we'll tell to thee,",
              "zh": "“能，残忍的母亲，我们会告诉你，"
            },
            {
              "original": "What sort of death for us you must die.",
              "zh": "为了我们，你必须怎样死去。"
            }
          ]
        },
        {
          "heading_zh": "第十四节",
          "lines": [
            {
              "original": "'Seven years a fowl in the woods,",
              "zh": "“七年做林中的飞鸟，"
            },
            {
              "original": "Seven years a fish in the floods.",
              "zh": "七年做洪水中的鱼。"
            }
          ]
        },
        {
          "heading_zh": "第十五节",
          "lines": [
            {
              "original": "'Seven years to be a church bell,",
              "zh": "“七年做教堂的钟，"
            },
            {
              "original": "Seven years a porter in hell.'",
              "zh": "七年在地狱里做守门人。”"
            }
          ]
        },
        {
          "heading_zh": "第十六节",
          "lines": [
            {
              "original": "'Welcome, welcome, fowl in the wood[s],",
              "zh": "“欢迎，欢迎，林中的飞鸟，"
            },
            {
              "original": "Welcome, welcome, fish in the flood[s].",
              "zh": "欢迎，欢迎，洪水中的鱼。"
            }
          ]
        },
        {
          "heading_zh": "第十七节",
          "lines": [
            {
              "original": "'Welcome, welcome, to be a church bell,",
              "zh": "“欢迎，欢迎，做教堂的钟，"
            },
            {
              "original": "But heavens keep me out of hell.'",
              "zh": "但愿上天让我免于地狱。”"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  }
,
  "joan::If You Were a Carpenter": {
    "album": "Joan",
    "album_year": 1967,
    "title": "If You Were a Carpenter",
    "category": "C",
    "songwriters": [
      "Tim Hardin"
    ],
    "language": "en",
    "theme_zh": "男子连番假设：若我是木匠、补锅匠、磨坊主，你还愿意嫁给我、爱我吗？女子答：愿意。",
    "interpretation_zh": "Tim Hardin 1966年的作品，同年Bobby Darin的版本打进排行榜前十；贝兹在《Joan》上的题名作《If You Were a Carpenter》。全歌是一场阶级试探：木匠、补锅匠、磨坊主都是靠手吃饭的人，他问的其实是——爱能不能越过身份与体面。女子的回答只有一次，却足够坚定：我会把你放在我之上。贝兹唱男子的提问与女子的回答于一身，对话感变成了自问自答的誓言。",
    "key_line_original": "Answer me, babe: yes I would",
    "key_line_zh": "回答我，亲爱的：是的，我愿意。",
    "listening_note_zh": "听最后一问重复时的语气，像把誓言又确认了一遍。",
    "sources": [
      "http://en.wikipedia.org/wiki/Joan_(album)",
      "https://www.songswithearlierhistories.com/tag/bobby-darin/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "他假设自己是木匠、她是淑女，问她是否仍愿嫁给他、为他生孩子；又假设自己以补锅为业，她是否仍愿跟在他身后，提着他做的锅。问题直指身份差距。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他请她把爱留给孤独与悲伤，自己交出全部的唯一，只求她给出明天。这段不再是假设，而是交换：我没有什么，只有我自己和往后的人生。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "若他双手在木头上劳作，她还爱他吗？她回答：愿意，我会把你放在我之上。若他是磨坊里磨面的磨坊主，她会不会想念梳妆盒与光亮的软鞋？"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "歌回到最初的木匠之问并重复收尾，像誓言需要说两遍才算数。阶级试探没有被回避，而是在回答里被爱情正面接住。爱在这里先于条件而存在。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "暂无正规单曲歌词页（Apple Music《Joan》专辑页兜底）",
      "url": "https://music.apple.com/us/album/joan-bonus-track-version/712134418",
      "provider": "Apple Music",
      "version": "Joan Baez album",
      "language": "en",
      "notes": "未找到可信的琼·贝兹版单曲歌词页，暂链 Apple Music《Joan》专辑页（已打开验证：Joan Baez，1967，14首含加值曲目）；上站时应标注为专辑页兜底，不要标成完整歌词页。"
    }
  }
,
  "joan::Annabel Lee": {
    "album": "Joan",
    "album_year": 1967,
    "title": "Annabel Lee",
    "category": "D",
    "songwriters": [
      "Edgar Allan Poe (poem)",
      "Don Dilworth (music)"
    ],
    "language": "en",
    "theme_zh": "海边王国里少年少女相爱，少女被嫉妒的天使夺走，叙述者夜夜躺在她海边的墓旁。",
    "interpretation_zh": "诗是Edgar Allan Poe 1849年的遗作，本身已入公有领域；但贝兹唱的是Don Dilworth的现代谱曲，谱曲与编配另有权利，因此本站按受保护歌曲处理，只写逐段大意，不把贝兹版呈现为完整译文。读者可经外链阅读坡诗原文。诗中叙述者把爱人的死归咎于天使的嫉妒，并宣称天堂与海底都拆不散两人的灵魂。贝兹五分钟的演唱把哥特式的执念唱成了摇篮曲般的守夜。",
    "key_line_original": "a love that was more than love",
    "key_line_zh": "一种超越爱情的爱。",
    "listening_note_zh": "听海浪般的重复句式如何一节节把人推向墓旁的守夜。",
    "sources": [
      "http://en.wikipedia.org/wiki/Joan_(album)",
      "https://viva.pressbooks.pub/amlit1/chapter/annabel-lee-1849-edgar-allan-poe/",
      "https://www.eapoe.org/WorkS/harrison/jah07n52.htm"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "许多许多年前，在海边的王国里，住着一位名叫安娜贝尔·李的少女，她活着只为爱叙述者、也被他所爱。开场如童话，地点却从一开始就带着海的阴影。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "两人当时都还是孩子，爱却超越了爱情本身，连天堂里有翼的六翼天使都嫉妒他们。纯真被写得越绝对，越预示着毁灭将以超自然的方式降临。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "正因如此，一阵风从云中吹出，冻僵了美丽的安娜贝尔·李；她出身高贵的亲族把她带走，关进海边王国的墓穴。死亡被写成一场抢夺。哥特气氛由此层层加深。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "天使们在天堂并不幸福，于是嫉妒这对恋人；叙述者认定，正是夜里那阵风冻死并杀死了她。指控天使，是他拒绝接受无常的方式。哥特气氛由此层层加深。"
      },
      {
        "label_zh": "第五节",
        "meaning_zh": "但他们的爱比年长者、智者们的爱更强，天上的天使与海底的恶魔都无法把他的灵魂与她的灵魂拆散。执念在此升格为信条。哥特气氛由此层层加深。"
      },
      {
        "label_zh": "第六节",
        "meaning_zh": "月亮升起便带来她的梦，星星升起便让他感到她的眼睛；整个夜里，他躺在心爱之人、新娘的墓旁，躺在海浪作响的墓边。哥特气氛由此层层加深。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "坡诗原文（公有领域，American Literature I选本）",
      "url": "https://viva.pressbooks.pub/amlit1/chapter/annabel-lee-1849-edgar-allan-poe/",
      "provider": "VIVA Pressbooks",
      "version": "Edgar Allan Poe poem (1849), public domain",
      "language": "en",
      "notes": "已打开验证：页面为Annabel Lee全文，标注(1849)，来源为公有领域选本。此链接是诗作原文，不是贝兹版歌词页；贝兹所唱为Don Dilworth现代谱曲，未找到可信的琼版歌词单曲页，专辑页兜底：https://music.apple.com/us/album/joan-bonus-track-version/712134418"
    }
  }
,
  "joan::Saigon Bride": {
    "album": "Joan",
    "album_year": 1967,
    "title": "Saigon Bride",
    "category": "C",
    "songwriters": [
      "Joan Baez",
      "Nina Dusheck (lyrics)"
    ],
    "language": "en",
    "theme_zh": "士兵向西贡新娘告别，去阻挡一股不见海的潮汐，连番追问要死多少人、杀多少孩子，潮水才会静止。",
    "interpretation_zh": "贝兹与Nina Dusheck合作的反越战歌，是《Joan》的收尾曲，Apple Music评介称之为政治意味浓厚的作品。潮汐是全歌的核心隐喻：它穿过丛林、绕过树木，有人说它黄、有人说它红，死后便都不重要——冷战的意识形态标签在尸体面前失效。歌还讽刺征兵话术：把年轻人带离街头、教他们有用的手艺、幸运的还有薪水。告别因此不是私人抒情，而是对战争机器的质问。",
    "key_line_original": "How many children must we kill",
    "key_line_zh": "我们必须杀死多少孩子？",
    "listening_note_zh": "听铜管编配的阴森感与告别句的重复，像潮水一次次涌回。",
    "sources": [
      "http://en.wikipedia.org/wiki/Joan_(album)",
      "https://music.apple.com/us/song/saigon-bride/712134523"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "他向忧郁的西贡新娘告别，要去阻挡一股从未见过海的潮汐；它穿过丛林、绕过树木，有人说它黄、有人说它红，死了便都不重要。战争先被写成自然灾害。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他连番追问：要多少死人才能筑起不破的堤坝，要杀多少孩子才能让波浪静止？奇迹如今代价高昂，人们却付得起。质问把反战立场说得毫不含糊。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "歌转而讽刺征兵的说辞：把年轻人带离街头、送去他们独自绝不会去的地方，教他们有用的手艺，幸运的男孩甚至有薪水。温情话术掩盖的是送死。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "人们为法老的陵墓而死，子宫仍源源不断；要多少人才能征服火星、多少死者才能抵达星辰？最后告别与潮汐的画面重现，问题仍无答案。这一段的情绪在此收束。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，琼·贝兹版）",
      "url": "https://music.apple.com/us/song/saigon-bride/712134523",
      "provider": "Apple Music",
      "version": "Joan Baez",
      "language": "en",
      "notes": "已打开验证：Saigon Bride by Joan Baez，1967，时长3:15，页面标题标注 Song with Lyrics；歌词正文在Apple Music应用内显示。"
    }
  },
  "any-day-now::Love Minus Zero/No Limit": {
    "album": "Any Day Now",
    "album_year": 1968,
    "title": "Love Minus Zero/No Limit",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "以一连串悖论描绘一位安静而坚定的爱人：她不靠誓言证明忠诚，爱也不受世俗成败衡量。",
    "interpretation_zh": "这是迪伦1965年《Bringing It All Back Home》中的情歌，题目像一道算术题，答案却拒绝计算。歌中人来人往谈局势、读引文、下结论，她只是轻声说话；失败与成功在她那里互相翻转。贝兹把这首歌放在全碟开头，像先声明：她唱迪伦不是模仿他的粗粝，而是以清澈咬字把复杂意象一字字照亮。纳什维尔乐手的乡村色彩，也让情歌有了新的呼吸。",
    "key_line_original": "she knows too much to argue or to judge",
    "key_line_zh": "她懂得太多，无须争辩，也无须评判。",
    "listening_note_zh": "留意电西塔琴与钢棒吉他营造的异域感，以及贝兹收起颤音、近乎透明的咬字。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/love-minus-zero-no-limit/",
      "https://bestclassicbands.com/joan-baez-any-day-now-review-dylan-1-31-22/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "爱人说话像沉默本身，没有口号与暴力；她不必宣称忠诚，却真实得像冰也像火。别人抱着玫瑰、按小时许诺，她的笑像花，情人节的礼物买不动她。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "车站与廉价商店里，人们谈局势、读书、重复引文，在墙上得出结论；有人谈未来，她却轻声说，世上没有哪种成功像失败，失败也不是成功。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "阴谋的匕首悬着，仪式与烛光环绕，连棋盘上的小卒也心怀怨恨；火柴搭成的雕像彼此倒塌。她只眨眨眼，不争辩也不评判，因为她看得太透。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "午夜的桥颤动，乡间医生徘徊，银行家的侄女追求完美，期待智者带来礼物。风像锤子呼啸，夜冷雨急，她像一只折翼的乌鸦停在叙述者窗前。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/love-minus-zero-no-limit/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已逐一打开验证；贝兹演唱的词句与官方文本可能有个别出入，上站时应标注为迪伦官方歌词页，而非贝兹版逐字歌词。"
    }
  },
  "any-day-now::North Country Blues": {
    "album": "Any Day Now",
    "album_year": 1968,
    "title": "North Country Blues",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "一位矿工妻子讲述北方铁矿小镇从繁荣到关闭的半生：亲人死于矿井，丈夫最终离去，孩子也将离开。",
    "interpretation_zh": "迪伦以女性第一人称写经济衰退，贝兹来唱便不再是借来的声音，而像亲历者的自述。矿场关闭不是抽象新闻：它先夺走父亲与哥哥，再缩短工时，最后让丈夫在沉默中消失。歌里没有控诉的呐喊，只有窗边等待、酒气与日渐空荡的街道。正因如此，它成为全碟最沉重的一首社会叙事，也显出贝兹叙事歌的功力——她不煽情，只让事实逐年累积，听众自己感到窒息。",
    "key_line_original": "there ain't nothing here now to hold them",
    "key_line_zh": "如今这里已没有什么能留住他们了。",
    "listening_note_zh": "听她压低声线、放慢叙述的速度；每一段结尾的停顿都像小镇又熄了一盏灯。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/north-country-blues/",
      "https://bestclassicbands.com/joan-baez-any-day-now-review-dylan-1-31-22/"
    ],
    "verse_sections": [
      {
        "label_zh": "开头与童年（合并）",
        "meaning_zh": "叙述者请朋友围坐，讲述红铁矿曾经丰盛、如今小镇空荡的往事。她在镇的另一头长大，母亲早病，由哥哥带大，童年一开始就蒙着丧失。"
      },
      {
        "label_zh": "矿难与婚事（合并）",
        "meaning_zh": "铁矿石年复一年运出，挖掘机轰鸣，直到哥哥像父亲一样没能回家。漫长冬日后她辍学，嫁给矿工John Thomas，以为生活能就此安定。"
      },
      {
        "label_zh": "繁荣转衰（合并）",
        "meaning_zh": "几年里日子还过得去，饭盒每季装满，三个孩子相继出生；随后工时无故减半，矿井关闭，空气里的火也像冻住了，衰败一步步逼近家门。"
      },
      {
        "label_zh": "关矿的理由",
        "meaning_zh": "来人宣布十一号矿井一周内关闭：东方抱怨矿石太贵，南美矿工几乎不要工钱。资本的算盘一拨，整个小镇的生计便被判定不值得继续。"
      },
      {
        "label_zh": "丈夫离去（合并）",
        "meaning_zh": "矿门上锁，红铁锈蚀，屋里酒气沉重，沉默让时间加倍漫长。她守在窗边，某天清晨床已空了，只剩她独自带着三个孩子。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "夏天过去，地面转冷，商店一家家关门。她预见孩子长大后都会离开，因为这里已没有什么能留住他们；个人命运与小镇命运合而为一。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/north-country-blues/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已逐一打开验证；贝兹演唱的词句与官方文本可能有个别出入，上站时应标注为迪伦官方歌词页，而非贝兹版逐字歌词。"
    }
  },
  "any-day-now::You Ain't Goin' Nowhere": {
    "album": "Any Day Now",
    "album_year": 1968,
    "title": "You Ain't Goin' Nowhere",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "冬日困局中的一首轻快小调：哪儿也去不了，反而等着新娘到来、坐进安乐椅里飞翔。",
    "interpretation_zh": "这是迪伦与The Hawks在1967年“地下室录音带”时期写下的歌，贝兹录制时迪伦自己尚未正式发行，The Byrds的版本同年先走红。歌词故意荒诞——成吉思汗、长号般的意象与安乐椅并置——核心却是一种放下：信寄得再多、帐篷收得再好，冬天不走，人就走不了。贝兹唱得松弛俏皮，是全碟少有的阳光，也提醒人迪伦的荒诞里常藏着最朴素的安慰：走不了，就先坐下来。",
    "key_line_original": "you ain't goin' nowhere",
    "key_line_zh": "你哪儿也去不了。",
    "listening_note_zh": "多布罗吉他领着松散的律动，小提琴在旁点缀；听副歌里她近乎嬉笑的上扬。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/you-aint-goin-nowhere/",
      "https://bestclassicbands.com/joan-baez-any-day-now-review-dylan-1-31-22/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节与副歌",
        "meaning_zh": "乌云疾驰、雨不肯停、门关不上、栏杆结冰，叙述者劝人别再想冬天，因为反正哪儿也去不了。副歌却欢呼起来：明天新娘要来，两人要坐进安乐椅里飞。"
      },
      {
        "label_zh": "第二节与副歌",
        "meaning_zh": "他不在乎寄来多少封信，清晨来了又去；收起钱、打包帐篷，结论仍是走不了。副歌的安乐椅幻想再次升起，把被困写成了心甘情愿的等待。"
      },
      {
        "label_zh": "第三节与副歌",
        "meaning_zh": "他要一支长笛、一把能开枪的枪，还有各种替代品，甚至把自己绑在有根的树上。荒诞的购物单越列越长，越显出行动的无望与幽默。"
      },
      {
        "label_zh": "第四节与副歌",
        "meaning_zh": "连成吉思汗也无法让他的国王们都睡个好觉；至于那座陡山，等走到跟前再爬。宏大历史被拉回日常，副歌最后一次把困局唱成庆典。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/you-aint-goin-nowhere/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已逐一打开验证；贝兹演唱的词句与官方文本可能有个别出入，上站时应标注为迪伦官方歌词页，而非贝兹版逐字歌词。"
    }
  },
  "any-day-now::Drifter's Escape": {
    "album": "Any Day Now",
    "album_year": 1968,
    "title": "Drifter's Escape",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "一名流浪者在法庭上不知自己何罪，审判陷入闹剧，最后靠一道闪电劈开法院而逃脱。",
    "interpretation_zh": "出自迪伦1967年底的《John Wesley Harding》，是他寓言式写作的典型：罪名不明、法官落泪、陪审团起哄，司法程序越庄严越荒谬。闪电既是天意也是笑点——人间的法庭无法给出公正，只能由自然来打断。贝兹唱得紧凑明快，多布罗与鼓点推着故事跑，让这首短歌像一出三分钟的黑色喜剧，笑完之后，问题仍留在原地：他到底犯了什么罪？",
    "key_line_original": "I still do not know what I've done wrong",
    "key_line_zh": "我仍不知道自己做错了什么。",
    "listening_note_zh": "留意鼓点的机灵与多布罗的穿插；结尾闪电落下时，贝兹的收束干净利落。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/drifters-escape/",
      "https://bestclassicbands.com/joan-baez-any-day-now-review-dylan-1-31-22/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "流浪者被从法庭带走时求助，说自己的旅途并不愉快、时间也不多了，而他至今不知道自己究竟做错了什么。无罪与有罪从一开始就悬而未决。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "法官脱下法袍，眼含泪水，反问他为何还要试图理解。门外人群骚动，门内法官走下席位，陪审团却喊着要更多，秩序在同情与看热闹之间崩解。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "服务员与护士喊着制止陪审团，说审判已经够糟，如今更是糟上十倍。法庭彻底变成闹剧，没有人还在关心流浪者本人的命运。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "就在此时，一道闪电把法院劈得变了形；众人跪下祈祷之际，流浪者趁乱逃走。公正没有到来，自由却以最荒诞的方式降临。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/drifters-escape/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已逐一打开验证；贝兹演唱的词句与官方文本可能有个别出入，上站时应标注为迪伦官方歌词页，而非贝兹版逐字歌词。"
    }
  },
  "any-day-now::I Pity the Poor Immigrant": {
    "album": "Any Day Now",
    "album_year": 1968,
    "title": "I Pity the Poor Immigrant",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "叙述者反复说“我怜悯那可怜的移民”：他作恶、说谎、贪恋财富，最终一无所有、孤独终老。",
    "interpretation_zh": "同出《John Wesley Harding》，这首歌的“移民”更像一种道德寓言：一个背井离乡、把灵魂押在财富上的人。怜悯不是宽恕——他用手指行骗、每口气都在说谎——而是看穿其空虚后的悲哀。贝兹以钢琴为底、唱得庄重克制，让谴责听起来像悼词；1968年的美国正为移民与战争撕裂，这首歌因此格外刺耳——它问的不是他从哪里来，而是他把自己卖给了什么。",
    "key_line_original": "who falls in love with wealth itself",
    "key_line_zh": "他爱上了财富本身。",
    "listening_note_zh": "钢琴主导的编配很素净；听每段开头“我怜悯”四字如何一次比一次沉。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/i-pity-poor-immigrant/",
      "https://bestclassicbands.com/joan-baez-any-day-now-review-dylan-1-31-22/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "他希望自己当初留在故乡，竭尽全力作恶，最后总是孤身一人；他用手指行骗、每口气都在说谎，热烈地憎恨自己的生活，又同样恐惧死亡。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他的力气白白耗尽，天堂坚硬如铁甲，泪水像雨；他吃却不饱，听却不见，爱上财富本身，并转身背弃了叙述者。欲望越满，内心越空。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他在泥泞中践踏，满口大笑，用鲜血筑起自己的城镇；他的一切幻象终将如玻璃碎裂。叙述者在他欢欣到来之时怜悯他，因为那欢欣注定崩塌。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/i-pity-poor-immigrant/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已逐一打开验证；贝兹演唱的词句与官方文本可能有个别出入，上站时应标注为迪伦官方歌词页，而非贝兹版逐字歌词。"
    }
  },
  "any-day-now::Tears of Rage": {
    "album": "Any Day Now",
    "album_year": 1968,
    "title": "Tears of Rage",
    "category": "C",
    "songwriters": [
      "Bob Dylan",
      "Richard Manuel"
    ],
    "language": "en",
    "theme_zh": "以父亲的口吻质问女儿：我们曾把你抱在怀里，如今你却把我们抛在一边——愤怒之泪也是悲伤之泪。",
    "interpretation_zh": "这是全碟唯一合写曲，迪伦作词、The Band的Richard Manuel谱曲，源于1967年“地下室录音带”，The Band同年在《Music from Big Pink》发表了他们的版本。歌中的父女关系常被读作代际决裂，乃至对美国本身的质问。贝兹大胆地以清唱演绎，没有乐队托底，全靠气息与音准撑起质问与哀求，是全碟最令人屏息的时刻之一。",
    "key_line_original": "tears of rage, tears of grief",
    "key_line_zh": "愤怒之泪，悲伤之泪。",
    "listening_note_zh": "全曲清唱；特别听她唱到“thief”一词时陡然拔起的长音，愤怒与脆弱同时抵达。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/tears-rage/",
      "https://bestclassicbands.com/joan-baez-any-day-now-review-dylan-1-31-22/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节与副歌",
        "meaning_zh": "独立日那天我们把你抱在怀里，如今你却要把我们全抛开、打发上路。世上哪个女儿会这样对待父亲，让他侍候左右、得到的永远是拒绝？副歌追问：为何我总成了窃贼？"
      },
      {
        "label_zh": "第二节与副歌",
        "meaning_zh": "我们为你指路、在沙上刻下你的名字，你却只当那是站立之处；当你发现无人可信时，旁人只觉得那是孩子气。副歌再起，孤独与人生短暂成为唯一的底牌。"
      },
      {
        "label_zh": "第三节与副歌",
        "meaning_zh": "你去接受那些虚假的教导时毫无痛苦，我们却从未相信；如今心像装满金子的钱包。这样的爱为何每况愈下？副歌最后一次落下，质问没有答案。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/tears-rage/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已逐一打开验证；贝兹演唱的词句与官方文本可能有个别出入，上站时应标注为迪伦官方歌词页，而非贝兹版逐字歌词。"
    }
  },
  "any-day-now::Sad Eyed Lady of the Lowlands": {
    "album": "Any Day Now",
    "album_year": 1968,
    "title": "Sad Eyed Lady of the Lowlands",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "一首十一分钟的长歌，以层层叠叠的意象凝视一位“低地悲眼女士”，叙述者只问：我该等候，还是把一切留在你门前？",
    "interpretation_zh": "这是迪伦《Blonde on Blonde》的压轴长曲，通常认为写给妻子Sara，也有人猜测与贝兹有关，贝兹本人曾以为写的是她。她以几乎与原版等长的十一分钟完整唱完，不删节、不讨好，让这首歌成为双张专辑第二面的重心。女性声音唱这首凝视女性的歌，目光由占有转为体认：她既是被歌唱者，也像在替那位女士回答。",
    "key_line_original": "should I leave them by your gate",
    "key_line_zh": "我该把它们留在你门前吗？",
    "listening_note_zh": "不要快进：听细腻的器乐点缀如何托住长句，以及副歌每次回来时她语气的微妙变化。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/sad-eyed-lady-lowlands/",
      "https://en.wikipedia.org/wiki/Sad_Eyed_Lady_of_the_Lowlands"
    ],
    "verse_sections": [
      {
        "label_zh": "第一至二节（合并）",
        "meaning_zh": "她有水银般的嘴、烟雾般的眼睛、韵文般的祈祷与银十字，声音如钟；口袋终于受到保护，电车般的幻象铺在草地上，肌肤如丝、面庞如玻璃。叙述者问：他们以为谁能埋葬她、谁又能承载她？"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "推罗的国王们拿着罪犯名单排队等候一吻，她不会料到事情变成这样；童年的火焰、西班牙式的举止、母亲的药物与牛仔的嘴并置，叙述者问：谁能抵挡她？"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "农夫与商人决定向她展示藏起的死天使，选她来同情他们一方，又希望她为农场认罪；她脚边是海，怀里抱着流氓的孩子，叙述者问：他们怎能说服她？"
      },
      {
        "label_zh": "第五节",
        "meaning_zh": "她有罐头厂街的铁皮记忆、终究离去的杂志丈夫，以及藏不住的温柔；如今她与自己的窃贼站在一起，手指折着圣牌，面庞如圣徒、灵魂如幽灵，谁又能摧毁她？"
      },
      {
        "label_zh": "副歌（贯穿全曲）",
        "meaning_zh": "低地的悲眼女士啊，悲眼先知说没有人会来那里。叙述者带着仓库般的眼睛与阿拉伯鼓，问自己该把一切留在她门前，还是继续等候——这问题在每节之后重现，从未得到回答。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/sad-eyed-lady-lowlands/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已逐一打开验证；贝兹演唱的词句与官方文本可能有个别出入，上站时应标注为迪伦官方歌词页，而非贝兹版逐字歌词。"
    }
  },
  "any-day-now::Love Is Just a Four-Letter Word": {
    "album": "Any Day Now",
    "album_year": 1968,
    "title": "Love Is Just a Four-Letter Word",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "叙述者辗转多年才明白：所谓“爱不过是个四字母词”，陷阱原来都是自己设下的。",
    "interpretation_zh": "迪伦约在1965年写下此歌，自己从未正式发行、也未公开演唱；1965年纪录片《Dont Look Back》里，贝兹在酒店房间哼唱未完成的片段，说他写完她就录。三年后她真的录了，还发行单曲登上Hot 100第86位。这首歌几乎只靠贝兹活在世上，因此听来格外像两人的私语：她唱的既是迪伦的词，也是她守了多年的约定。",
    "key_line_original": "traps are only set by me",
    "key_line_zh": "陷阱原来都是我自己设下的。",
    "listening_note_zh": "电西塔琴再现，编配在乡村与流行之间；听她如何用宽广音域撑起每节末尾的长句。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/love-is-just-a-four-letter-word/",
      "https://en.wikipedia.org/wiki/Love_Is_Just_a_Four-Letter_Word"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "仿佛就在昨天，叙述者在吉普赛咖啡馆把心落在身后；朋友的朋友膝上抱着孩子，却谈着最自由的生活，眼里没有苦难。他第一次从她那里听见：爱不过是个四字母词。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "破晓时分，临街橱窗外猫叫不停，他闭口不言，因为经验浅薄、无话可说；她与孩子的父亲说话，以为他没听见，他却听见她说出那句话。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他悄然告别，投入自己的游戏，在一个个无名的生命之间漂流，寻找自己的分身与彻底的消融；找不到任何门时，他以为没有比那句话更荒谬的事了。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "他从不懂她对自己的男人说话时的意思，只能从自己出发，如今才明白：本该永恒的圣吻会化作烟雾，命运落在陌生人身上自由远行；陷阱都是自己设的。"
      },
      {
        "label_zh": "贝兹版末段（官方迪伦页未收）",
        "meaning_zh": "多年后与你并肩、时局倒转，奇怪得令人难以置信；听见“永远”之类的词，船队般的思绪涌过脑海。她无话可说，只能重复听来的那句：爱不过是个四字母词。此段见于贝兹演唱版本，迪伦官方歌词页未收录。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/love-is-just-a-four-letter-word/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已打开验证；官方文本只有四段，贝兹演唱版本另有末段（见逐段大意），上站时应注明此差异，勿标为贝兹版完整歌词。"
    }
  },
  "any-day-now::I Dreamed I Saw St. Augustine": {
    "album": "Any Day Now",
    "album_year": 1968,
    "title": "I Dreamed I Saw St. Augustine",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "梦见圣奥古斯丁活生生地寻找已被出卖的灵魂，醒来却发现自己也在杀害他的人之中。",
    "interpretation_zh": "同出《John Wesley Harding》。标题呼应工会歌曲《I Dreamed I Saw Joe Hill》，迪伦把烈士换成圣徒，梦境由控诉转为自省：圣徒高喊无人可称殉道者，你们并不孤单；叙述者却梦见自己参与了他的死亡。贝兹唱得朴素近乎平直，反而让结尾的恐惧更真实——这不是布道，而是一个人在玻璃前低头哭泣。",
    "key_line_original": "I bowed my head and cried",
    "key_line_zh": "我低下头，哭了起来。",
    "listening_note_zh": "听最后一段她如何收紧声音；醒来的惊恐不在高音，而在突然的安静里。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/i-dreamed-i-saw-st-augustine/",
      "https://bestclassicbands.com/joan-baez-any-day-now-review-dylan-1-31-22/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "叙述者梦见圣奥古斯丁像你我一样活着，腋下夹着毯子、身穿纯金外衣，在极度的苦难中穿行，寻找那些早已被出卖的灵魂。圣徒的出现先是一种搜寻。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "圣徒高声呼喊，要有天赋的国王与王后出来听他的悲诉：你们中间已没有可称自己的殉道者，你们尽管上路，但要知道自己并不孤单。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "叙述者又梦见圣奥古斯丁呼吸如火，而自己正是把他置于死地的人之一。他在愤怒中醒来，孤独而恐惧，手指抵着玻璃，低下头哭了。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/i-dreamed-i-saw-st-augustine/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已逐一打开验证；贝兹演唱的词句与官方文本可能有个别出入，上站时应标注为迪伦官方歌词页，而非贝兹版逐字歌词。"
    }
  },
  "any-day-now::Walls of Red Wing": {
    "album": "Any Day Now",
    "album_year": 1968,
    "title": "Walls of Red Wing",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "以少年犯的口吻描写明尼苏达州Red Wing感化院的高墙：十二到十七岁的孩子被当作强盗与罪犯关押。",
    "interpretation_zh": "迪伦1963年写下此歌，自己录过两次都未采用，直到1991年《The Bootleg Series》才正式发表；贝兹1968年的版本因此是它最早广为人知的录音之一。歌词用华尔兹的摇晃写囚禁，食堂、铁门、电网、守卫的棍棒逐一掠过，最后预言有人进监狱、有人当律师。贝兹唱得像民谣叙事，温柔与残酷并存，仿佛在替那些少年把名字一个个念出来。",
    "key_line_original": "inside the walls of Red Wing",
    "key_line_zh": "在Red Wing的高墙之内。",
    "listening_note_zh": "小提琴与踏板钢棒吉他带出德州舞厅的华尔兹感；听副歌般的重复如何像墙一再合拢。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/walls-red-wing/",
      "https://bestclassicbands.com/joan-baez-any-day-now-review-dylan-1-31-22/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "叙述者清楚记得囚犯的年龄：不小于十二岁、不大于十七岁。他们像强盗一样被扔进来，像罪犯一样被抛弃，关在Red Wing的高墙之内。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "从肮脏的食堂列队走向砖墙，累得说不出话、也唱不出歌；整个下午只能想起自己的家乡。日常的疲惫比刑罚更能消磨少年。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "大门是铸铁的，墙上是带电的铁丝网，必须远离围栏、低着头、守着自己的编号。规矩细密到姿态，自由被压缩成不触电的距离。"
      },
      {
        "label_zh": "第四至五节（合并）",
        "meaning_zh": "他向阴暗的地牢、通往银幕的木板路、被威胁的分钟告别；守卫们笑着站岗，手握棍棒像国王，盼着在木柴堆后逮住谁。权力在这里带着笑意。"
      },
      {
        "label_zh": "第六至八节（合并）",
        "meaning_zh": "夜里影子穿过十字窗，风把墙板吹得歌唱，他假装睡着；雨打棚屋、耳朵轰鸣，直到守卫的钥匙敲响清晨。最后他预言：有人进St. Cloud监狱，有人当律师，有人会在十字路口与你相遇。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/walls-red-wing/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已逐一打开验证；贝兹演唱的词句与官方文本可能有个别出入，上站时应标注为迪伦官方歌词页，而非贝兹版逐字歌词。"
    }
  },
  "any-day-now::Dear Landlord": {
    "album": "Any Day Now",
    "album_year": 1968,
    "title": "Dear Landlord",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "向“房东”恳求不要给灵魂标价：我负担沉重、梦想失控，但请不要低估我，我也不会低估你。",
    "interpretation_zh": "同出《John Wesley Harding》，常被解读为迪伦写给经纪人Albert Grossman的歌，但歌词本身更普遍：任何掌握他人生计与评价的人都是“房东”。它罕见地不愤怒，而是谈判——承认对方也受过苦，提出互不低估的契约。贝兹的民谣摇滚编配让恳求带了几分倔强，像站在门前不肯搬走的人，礼貌之下是寸步不让的自尊。",
    "key_line_original": "please don't put a price on my soul",
    "key_line_zh": "请不要给我的灵魂标价。",
    "listening_note_zh": "听她唱副歌式呼告时的克制；这首歌的力量不在爆发，而在不退让的礼貌。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/dear-landlord/",
      "https://bestclassicbands.com/joan-baez-any-day-now-review-dylan-1-31-22/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "叙述者请房东不要给他的灵魂标价：他的负担沉重，梦想不受控制；汽船汽笛响起时，他会把能给的都给，只希望对方能好好接受，取决于对方如何看待自己的生活。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他请房东听他说话：他知道对方受过许多苦，但这并不独特；人人有时都太拼命，想太快拥有太多，把生活塞满看得见却摸不着的东西。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他请房东不要驳回他的案子：他不打算争辩，也不打算搬走；人人都有自己的天赋，若对方不低估他，他也不会低估对方。契约以尊严收尾。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/dear-landlord/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已逐一打开验证；贝兹演唱的词句与官方文本可能有个别出入，上站时应标注为迪伦官方歌词页，而非贝兹版逐字歌词。"
    }
  },
  "any-day-now::One Too Many Mornings": {
    "album": "Any Day Now",
    "album_year": 1968,
    "title": "One Too Many Mornings",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "分手之后多熬了一个清晨、落后了一千英里：你从你的角度是对的，我从我的角度也是。",
    "interpretation_zh": "出自迪伦1964年《The Times They Are A-Changin'》，是他最温柔的告别歌之一。没有指责，只有疲惫：狗吠、夜幕、门阶的十字路口，以及一句近乎谅解的判语——双方都对，也都已太迟。贝兹在1968年重唱它，听来像对与迪伦那段关系的事后注脚；但歌本身克制得不指向任何人，这正是它的体面。",
    "key_line_original": "one too many mornings",
    "key_line_zh": "多熬了一个清晨。",
    "listening_note_zh": "听她把每段末尾的重复唱得越来越轻，像脚步声渐渐远去。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/one-too-many-mornings/",
      "https://bestclassicbands.com/joan-baez-any-day-now-review-dylan-1-31-22/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "街上狗在吠，天色渐暗，夜幕落下后狗也会安静；寂静的夜将被他脑海中的声响震碎，因为他多熬了一个清晨，落后了一千英里。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "站在门阶的十字路口，他的目光渐渐黯淡，转头望向曾与爱人躺卧的房间，又望回街道、人行道与招牌；距离在目光的往返中被量出来。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "那是一种不安而饥渴的感觉，并不意味着谁对谁不好；他说的每句话，她都能说得同样好。你从你的角度是对的，我从我的角度也是——两人只是一起太迟了。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/one-too-many-mornings/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已逐一打开验证；贝兹演唱的词句与官方文本可能有个别出入，上站时应标注为迪伦官方歌词页，而非贝兹版逐字歌词。"
    }
  },
  "any-day-now::I Shall Be Released": {
    "album": "Any Day Now",
    "album_year": 1968,
    "title": "I Shall Be Released",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "囚徒望见自西向东的光，相信“就在这一两天，我将被释放”——专辑标题即取自此歌副歌。",
    "interpretation_zh": "这是1967年“地下室录音带”时期的歌，贝兹录制时迪伦尚未正式发行，The Band同年在《Music from Big Pink》发表了他们的版本。歌中的囚禁既是字面也是处境：人人需要保护、人人终将跌倒、有人高喊被陷害。贝兹叠加了福音式和声，自己与自己合唱，让释放的盼望听起来像一群人的祷告；她后来在伍德斯托克也唱了这首歌。",
    "key_line_original": "any day now, I shall be released",
    "key_line_zh": "就在这一两天，我将被释放。",
    "listening_note_zh": "听叠录的和声如何把独唱变成合唱；副歌的“any day now”是全碟的题眼。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/i-shall-be-released/",
      "https://bestclassicbands.com/joan-baez-any-day-now-review-dylan-1-31-22/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节与副歌",
        "meaning_zh": "人们说一切都能被替代，却不是所有距离都近；叙述者记得每一个把他送到这里的人的脸。他看见自己的光自西向东照来，相信就在这一两天，他将被释放。"
      },
      {
        "label_zh": "第二节与副歌",
        "meaning_zh": "人们说人人需要保护、人人终将跌倒；他却发誓看见自己的倒影，在高墙之上的某处。副歌再起，释放的盼望越过墙头，照向墙外。"
      },
      {
        "label_zh": "第三节与副歌",
        "meaning_zh": "孤独人群中站在他身旁的人发誓自己无辜，整天高喊自己被陷害。叙述者不评判，只再次望见那道光，把个人的冤屈汇入共同的等待。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/i-shall-be-released/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已逐一打开验证；贝兹演唱的词句与官方文本可能有个别出入，上站时应标注为迪伦官方歌词页，而非贝兹版逐字歌词。"
    }
  },
  "any-day-now::Boots of Spanish Leather": {
    "album": "Any Day Now",
    "album_year": 1968,
    "title": "Boots of Spanish Leather",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "一对恋人以书信与对话告别：她远航他乡，他不要金银星钻，最后只请她寄回一双西班牙皮靴。",
    "interpretation_zh": "出自《The Times They Are A-Changin'》，常被认为与迪伦当时的恋人Suze Rotolo赴意大利有关。歌以对话体推进：她问要寄什么，他说只要她平安归来；来信却说归期未定。结尾要一双皮靴，是尊严的挽回——既然心已不在，至少留一件能穿着走路的东西。贝兹一人分饰两角，唱得含蓄而决绝，是全碟最动人的情歌之一。",
    "key_line_original": "Spanish boots of Spanish leather",
    "key_line_zh": "一双西班牙皮革的靴子。",
    "listening_note_zh": "留意她在对话两端语气的细微差别；最后一句落下时，像门轻轻关上。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/boots-spanish-leather/",
      "https://bestclassicbands.com/joan-baez-any-day-now-review-dylan-1-31-22/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "她说自己清晨就要远航，问有什么可以从海对岸寄给他；他说没有什么想要的，只愿她毫发无损地回到他身边，越过那片孤寂的海洋。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "她说也许他想要银或金做的精美之物，来自马德里的群山或巴塞罗那的海岸；他说即便拥有最暗夜的星与最深海的钻，也愿全部换她一个吻。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "她说自己可能去很久，只想问寄什么能让他好过些、让时光容易些；他说别再问了，那只带来悲伤，今天想要的，明天仍会想要。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "他在孤寂的日子收到她的来信，说不知何时回来，要看自己的心情。等待的性质在此改变：归期不再由航程决定，而由感情决定。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "他说若她必须这样想，心思一定在漂泊，心已不在他这里，而在她要去的国度；请她留意西风与暴风雨，并寄回一双西班牙皮靴。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/boots-spanish-leather/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已逐一打开验证；贝兹演唱的词句与官方文本可能有个别出入，上站时应标注为迪伦官方歌词页，而非贝兹版逐字歌词。"
    }
  },
  "any-day-now::Walkin' Down the Line": {
    "album": "Any Day Now",
    "album_year": 1968,
    "title": "Walkin' Down the Line",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "一首轻快的走路歌：钱从口袋破洞漏光、整夜没睡，脚步飞快，只为诉说烦乱的心。",
    "interpretation_zh": "迪伦1963年为出版商录了小样，自己多年未正式发行，贝兹的版本是它流传较广的早期录音之一。歌词是布鲁斯式的重复与自嘲：姑娘病了、钱来了又去、看见晨光不是因为早起而是没睡。放在沉重的双张专辑末段，它像一次喘息；贝兹唱得明快俏皮，证明她不只会唱挽歌，也会唱小调的幽默——轻快本身也是一种生存姿态，穷困与失眠都被脚步声带了过去。",
    "key_line_original": "to tell about my troubled mind",
    "key_line_zh": "只为诉说我烦乱的心。",
    "listening_note_zh": "听副歌重复时她的律动感；这首歌的妙处在脚步声一般的推进。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/walkin-down-line/",
      "https://bestclassicbands.com/joan-baez-any-day-now-review-dylan-1-31-22/"
    ],
    "verse_sections": [
      {
        "label_zh": "副歌与第一节",
        "meaning_zh": "他沿着路走，脚步飞快，只为诉说烦乱的心；他的姑娘心情沉重、身体不适，何时好转只有时间知道。烦恼以最轻快的节奏被唱出来。"
      },
      {
        "label_zh": "第二节与副歌",
        "meaning_zh": "他的钱来了又去，在衣服口袋的破洞里流淌漏光。贫穷被写成物理现象：不是花掉的，是漏掉的。副歌再起，脚步不停。"
      },
      {
        "label_zh": "第三节与副歌",
        "meaning_zh": "他看见晨光，不是因为早起，而是整夜没睡。失眠与赶路合而为一，副歌的“诉说烦乱的心”在此有了具体的夜晚。"
      },
      {
        "label_zh": "第四节与副歌",
        "meaning_zh": "他穿上走路鞋，发誓不会输，相信自己得了走路布鲁斯。结尾不是抵达，而是继续走——这正是这首小歌的全部哲学。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/walkin-down-line/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已逐一打开验证；贝兹演唱的词句与官方文本可能有个别出入，上站时应标注为迪伦官方歌词页，而非贝兹版逐字歌词。"
    }
  },
  "any-day-now::Restless Farewell": {
    "album": "Any Day Now",
    "album_year": 1968,
    "title": "Restless Farewell",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "借爱尔兰民歌《The Parting Glass》的旋律告别：钱花光了、酒喝完了、打烊时间到，我要上路了。",
    "interpretation_zh": "迪伦1963年10月写下此歌，放在《The Times They Are A-Changin'》结尾，常被读作他向民谣圈与媒体凝视的独立宣言；贝兹也把它放在全碟最后，与迪伦当年的安排呼应。由她来唱这首“告别”别有意味：她既是那个圈子的中心人物，也是目送他离开的人。她唱得庄重明亮，把决绝唱成了祝福，也为整张向迪伦致意的专辑画上句号。",
    "key_line_original": "bid farewell and not give a damn",
    "key_line_zh": "道一声告别，毫不在乎。",
    "listening_note_zh": "作为全碟收尾听：五段告别逐层推进，最后一句落下时不要急着换歌。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/restless-farewell/",
      "https://en.wikipedia.org/wiki/Restless_Farewell"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "他一生花掉的钱，无论正当与否，都乐意从朋友手中滑过，用来牢牢系住时光；如今酒瓶空了、桌子满溢、街角招牌说打烊了，他要告别上路。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他触碰过的每个姑娘，都不是出于伤害；他伤害过的，也不是出于故意。但要做朋友、弥补过错，需要时间与停留，而他的脚已指向远离过去的方向。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他面对的每个敌人，起因都在他们相遇之前；他为之奋斗的每个事业，都全力以赴、无悔无愧。黑暗终将消退，幕布拉开时总有人要迎接黎明，而他要在夜里告别。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "每个在他心中打结的念头，若解不开他会发疯；但他唱歌不是为了在无知的目光下赤裸，而是为自己与朋友。线虽被切断，却不是真正的终点，只是告别到再见。"
      },
      {
        "label_zh": "第五节",
        "meaning_zh": "一只假钟试图敲出他的时间来羞辱他，流言的尘土扑面而来；但箭若笔直、箭头若锋利，便能穿透再厚的尘土。他要坚守立场、保持本色，道别而毫不在乎。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/restless-farewell/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已逐一打开验证；贝兹演唱的词句与官方文本可能有个别出入，上站时应标注为迪伦官方歌词页，而非贝兹版逐字歌词。"
    }
  },
  "david-s-album::If I Knew": {
    "album": "David's Album",
    "album_year": 1969,
    "title": "If I Knew",
    "category": "D",
    "songwriters": [
      "Nina Dusheck (lyrics)",
      "Pauline Marden (music)"
    ],
    "language": "en",
    "theme_zh": "开篇情歌把“不勇敢”重新定义为温柔：她愿把野鸽与花的秘密只告诉那个不肯伤害生灵的人。",
    "interpretation_zh": "这是专辑的题献式开篇。世人说他不是勇敢的男子、甚至算不上男子，因为他不像秋天猎手那样射杀野物；歌者却反过来说，正因如此，她才愿把野鸽飞向何处、稀有的卡利普索兰开在哪里，只告诉他一个人。放在哈里斯即将因拒服兵役入狱的背景下听，“懦弱”的指控与贝兹的辩护几乎不言自明：拒绝杀戮不是怯懦，而是另一种勇气。末段剑悬在两人之间，她的歌全为他而唱，私人情话与反战立场合而为一。",
    "key_line_original": "my songs are all for you",
    "key_line_zh": "我的歌全都是为你而唱",
    "listening_note_zh": "听每节末尾轻哼的拖腔，像耳语；纳什维尔伴奏很克制，让辩护显得亲密而非宣言。",
    "sources": [
      "https://en.wikipedia.org/wiki/David%27s_Album",
      "https://www.shazam.com/song/711943534/if-i-knew"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "若知道野鸽飞往何处，她不会告诉猎人，只会告诉他。人们说他不勇敢、甚至不像个男子，因为他不肯像秋天的猎手那样射杀野物；她却把这份不忍心看作值得信任的理由。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "若知道卡利普索兰在哪里开放，她不会告诉女士们，只告诉他。他不会为金钱或爱情摘花、伤一片花瓣，正如他不会射下鸽子；秘密只托付给懂得珍惜生灵的人。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "若知道两人的绿色爱情生长在哪里，她不会告诉旁人，只告诉他。世人称他怯懦，她知道那不是真的；即便一把剑悬在两人之间，她的歌也全是为他而唱。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，琼·贝兹版）",
      "url": "https://www.shazam.com/song/711943534/if-i-knew",
      "provider": "Shazam",
      "version": "Joan Baez",
      "language": "en",
      "notes": "已核：Shazam琼·贝兹版歌词页，词曲署名Nina Dusheck、Pauline Marden。"
    }
  },
  "david-s-album::Rock Salt and Nails": {
    "album": "David's Album",
    "album_year": 1969,
    "title": "Rock Salt and Nails",
    "category": "C",
    "songwriters": [
      "Bruce \"Utah\" Phillips"
    ],
    "language": "en",
    "theme_zh": "被谎言辜负的人在无眠之夜里，把怨恨推到近乎暴力的幻想边缘。",
    "interpretation_zh": "犹他·菲利普斯1961年写下这首苦涩的情歌，据说醉后唱给朋友听便再不肯唱，因为太愤怒。河岸柳树、野鸟低鸣的开场越美，后面的背叛越刺人：信写满羞耻，良心仍回响着她的名字，夜长得睡不着，孤单到唱不出、哭不出。末节把女子比作黑鸟、画眉与松鼠，扬言往猎枪里装岩盐和钉子——民间歌谣式的报复幻想。贝兹以清亮嗓音唱这份怨毒，反差本身就是张力；她后来在2003年又重录了它。",
    "key_line_original": "too lonesome to sing",
    "key_line_zh": "孤单得唱不出声，空虚得哭不出来",
    "listening_note_zh": "听末节重复装枪一句时她的咬字：不咆哮，冷静得更令人不安。",
    "sources": [
      "https://extrachill.com/the-meaning-of-utah-phillips-rock-salt-and-nails/",
      "https://www.shazam.com/song/1404738275/rock-salt-and-nails-live",
      "https://en.wikipedia.org/wiki/David%27s_Album"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "河岸边柳树低垂，野鸟低声啼鸣，洼地里水流冰冷；正是在那里，她第一次听信了对方的谎言。美景成为背叛的坐标，往事一想起便带着寒意。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "如今她躺在床上仍看见那张甜美的脸，过去无法被时间抹去；对方的来信写满羞耻，她相信其良心仍在回响着自己的名字，怨与念纠缠不清。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "夜晚漫长，忧伤深重，没有什么比无眠之夜更难熬；她独自走出去望着天空，孤单得唱不出声，空虚得哭不出来，情绪被压到临界点。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "她发出民间歌谣式的狠话：若女子是黑鸟或画眉，她愿在寒冷沼泽里久久埋伏；若是尾巴蓬松的松鼠，她就往猎枪里装满岩盐和钉子，报复幻想喷薄而出。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Tyler Childers现场版）",
      "url": "https://www.shazam.com/song/1404738275/rock-salt-and-nails-live",
      "provider": "Shazam",
      "version": "Tyler Childers (live)",
      "language": "en",
      "notes": "未找到可信的琼·贝兹版单曲歌词页；此为Tyler Childers版，词曲署名Bruce Duncan \"Utah\" Phillips，段落与贝兹版大体相同，须标注版本。"
    }
  },
  "david-s-album::Glad Bluebird of Happiness": {
    "album": "David's Album",
    "album_year": 1969,
    "title": "Glad Bluebird of Happiness",
    "category": "D",
    "songwriters": [
      "Darryl Skrabak"
    ],
    "language": "en",
    "theme_zh": "孤独的流浪者追随一只蓝鸟越洋远行，把幸福理解为一场至死方休的追逐。",
    "interpretation_zh": "这首1969年的新作是全碟最飘忽的一首。背着重包、满心孤寂的人在路上遇见蓝鸟，鸟说愿做他的快乐，随即飞向大洋彼岸无人认识他的地方。他决定跟随，思绪被风吹散，从一岸追到另一岸，见过沙漠落日与乞力马扎罗的融雪。末段他说要追到鸟死、自己也随之而去，再把鸟从海里捞起晾干，包好送给听者。幸福不是占有，而是追随与转赠；在这张离别专辑里，它像一封寄往远方的信。",
    "key_line_original": "my bluebird of happiness",
    "key_line_zh": "我的幸福蓝鸟",
    "listening_note_zh": "听副歌里蓝鸟远飞的旋律线，轻快中带怅惘，与歌词的至死追随形成对照。",
    "sources": [
      "https://en.wikipedia.org/wiki/David%27s_Album",
      "http://ww.traditionalmusic.co.uk/baez/pdf/glad_bluebird_of_happiness-joan-baez.pdf"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "他背着沉重的包在路上走，不在乎去向何方，心里满是孤寂；一只蓝鸟飞来，说见他如此悲伤，愿试着成为他的快乐，幸福以一只鸟的形象出现。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "蓝鸟飞向蓝色大洋的远方，去往无人认识他的地方。副歌每次回来，都把距离拉得更远：快乐始终在前方飞行，追逐者只能望着它远去。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他决定跟随蓝鸟，思绪渐渐模糊，被风吹散，从一岸追到另一岸、从一地迁到一地；他见过炎热的月亮、寒冷的星星、沙漠落日与乞力马扎罗的融雪。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他要追随这只鸟直到它死去，那时自己也将随之而去，人生注定改变；他会把鸟身从海里捞起，在信风中晾干，包好送给对方——把幸福转赠出去。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "暂无正规单曲歌词页（Apple Music《David's Album》专辑页兜底）",
      "url": "https://music.apple.com/ca/album/davids-album-bonus-track/711943518",
      "provider": "Apple Music",
      "version": "Joan Baez album",
      "language": "en",
      "notes": "未找到可信的Shazam/Musixmatch/Genius单曲歌词页，暂链Apple Music专辑页（已核：Joan Baez，1969，含此曲）；上站须标注为专辑页兜底，不要标成完整歌词页。"
    }
  },
  "david-s-album::Green, Green Grass of Home": {
    "album": "David's Album",
    "album_year": 1969,
    "title": "Green, Green Grass of Home",
    "category": "C",
    "songwriters": [
      "Curly Putman"
    ],
    "language": "en",
    "theme_zh": "归乡的美梦醒来是死囚牢房：他只能以被埋葬的方式回到故乡的绿草之下。",
    "interpretation_zh": "Curly Putman的乡村经典1965年由Porter Wagoner唱红，次年Tom Jones版风靡全球。前半段是完美的归乡图：火车停下，父母相迎，金发樱唇的玛丽跑来，老屋与童年橡树都在，触摸故乡绿草何等美好。随后叙述转为独白——他醒在四面灰墙的牢房里，意识到只是做梦；黎明时守卫与神父将陪他走向刑场。贝兹版结尾改得更温柔：大家将在橡树荫下相聚，在绿草之下重逢。放在丈夫入狱前夕的专辑里，囚禁与归乡的主题令人心惊。",
    "key_line_original": "the green, green grass of home",
    "key_line_zh": "能触摸故乡的绿草，真好",
    "listening_note_zh": "留意梦醒处伴奏与语气的转折，前半越温暖，后半的灰墙越冰冷。",
    "sources": [
      "https://www.shazam.com/song/1744030987/green-green-grass-of-home",
      "https://www.chimesfreedom.com/2013/05/02/the-end-of-marylands-death-penalty-and-green-green-grass-of-home/",
      "https://en.wikipedia.org/wiki/David%27s_Album"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "故乡小镇看起来毫无变化，他走下火车，父母前来迎接，金发、樱唇的玛丽沿路跑来；能触摸故乡的绿草真好，归乡的喜悦被写得具体而温暖。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "老屋仍在，只是油漆开裂干枯，童年攀爬过的橡树还在；他与玛丽沿小路散步，众人伸着手臂、微笑着迎他，故乡仿佛从未失去他。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他忽然醒来，看见四面灰墙，才明白刚才只是梦：守卫与悲伤的老神父将在黎明陪他同行，他是等待处决的死囚，归乡原来遥不可及。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "他将再次触摸故乡绿草——众人会在橡树荫下相见。贝兹版把埋葬改写成重逢：即便以死亡的方式回家，绿草之下仍有团聚的盼望。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Tom Jones版）",
      "url": "https://www.shazam.com/song/1744030987/green-green-grass-of-home",
      "provider": "Shazam",
      "version": "Tom Jones",
      "language": "en",
      "notes": "未找到可信的琼·贝兹版单曲歌词页；此为Tom Jones版，结尾与贝兹版不同（贝兹版作重逢），须标注版本。"
    }
  },
  "david-s-album::Will the Circle Be Unbroken": {
    "album": "David's Album",
    "album_year": 1969,
    "title": "Will the Circle Be Unbroken",
    "category": "A",
    "songwriters": [
      "Ada R. Habershon (lyrics)",
      "Charles H. Gabriel (music)"
    ],
    "language": "en",
    "theme_zh": "1907年的福音圣歌追问：离散的家人，终有一天能否在天上重新围成完整的圆。",
    "interpretation_zh": "这首圣歌1907年由Ada R. Habershon作词、Charles H. Gabriel作曲，副歌后来被卡特家族1935年改写成葬礼名曲，流传更广。原作的视角是劝勉：亲人已在荣耀中，童年听过的圣歌还在耳边，炉边的座位却一个个空了——圆圈还会完整吗？贝兹在纳什维尔以乡村乐队唱它，放在丈夫即将入狱、家庭面临离散的时刻，副歌的追问既是信仰问题，也是她自己的问题。此处全译1907年原作，卡特版歌词为另一版本，未在此译出。",
    "key_line_original": "will the circle be unbroken",
    "key_line_zh": "这圆圈会不会完整无缺",
    "listening_note_zh": "听副歌每次回来时和声的加入，像家人一个个回到炉边，追问却始终没有答案。",
    "sources": [
      "https://en.wikipedia.org/wiki/Will_the_Circle_Be_Unbroken",
      "https://www.ibiblio.org/jimmy/folkden-wp/?p=8388",
      "https://en.wikipedia.org/wiki/David%27s_Album"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "1907年福音圣歌，Ada R. Habershon作词、Charles H. Gabriel作曲，已进入公有领域。卡特家族1935年的改写版是另一文本（副歌大体相同、主歌重写），不在此译；贝兹演唱的段落选择与顺序可能与原作不同。",
      "verse_selection_note_zh": "以下按1907年原作五节加副歌全译；副歌在演唱中每节后重复，此处只译一次。",
      "source_url": "https://en.wikipedia.org/wiki/Will_the_Circle_Be_Unbroken",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "There are loved ones in the glory",
              "zh": "有亲爱的人已在荣耀之中，"
            },
            {
              "original": "Whose dear forms you often miss",
              "zh": "你常常想念他们亲切的身影；"
            },
            {
              "original": "When you close your earthly story",
              "zh": "当你结束尘世的故事，"
            },
            {
              "original": "Will you join them in their bliss?",
              "zh": "你会加入他们的极乐吗？"
            }
          ]
        },
        {
          "heading_zh": "副歌",
          "lines": [
            {
              "original": "Will the circle be unbroken",
              "zh": "这圆圈会不会完整无缺，"
            },
            {
              "original": "By and by, by and by?",
              "zh": "在不久的将来，在不久的将来？"
            },
            {
              "original": "Is a better home awaiting",
              "zh": "是否有一个更美好的家在等待，"
            },
            {
              "original": "In the sky, in the sky?",
              "zh": "在天上，在天上？"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "In the joyous days of childhood",
              "zh": "在童年快乐的日子里，"
            },
            {
              "original": "Oft they told of wondrous love",
              "zh": "他们常讲述奇妙的爱，"
            },
            {
              "original": "Pointed to the dying Saviour",
              "zh": "指向那位为世人而死的救主；"
            },
            {
              "original": "Now they dwell with Him above",
              "zh": "如今他们与祂同住在高天之上。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "You remember songs of heaven",
              "zh": "你还记得天堂的歌吗，"
            },
            {
              "original": "Which you sang with childish voice",
              "zh": "那是你用稚嫩嗓音唱过的；"
            },
            {
              "original": "Do you love the hymns they taught you",
              "zh": "你爱他们教你的圣歌吗，"
            },
            {
              "original": "Or are songs of earth your choice?",
              "zh": "还是你选择了尘世的歌？"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "You can picture happy gath'rings",
              "zh": "你能想见欢乐的聚会，"
            },
            {
              "original": "Round the fireside long ago",
              "zh": "很久以前围在炉火旁；"
            },
            {
              "original": "And you think of tearful partings",
              "zh": "你也想起含泪的离别，"
            },
            {
              "original": "When they left you here below",
              "zh": "当他们把你留在这尘世之下。"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "One by one their seats were emptied",
              "zh": "他们的座位一个一个空了，"
            },
            {
              "original": "One by one they went away",
              "zh": "他们一个一个离去了；"
            },
            {
              "original": "Now the family is parted",
              "zh": "如今这个家已经离散，"
            },
            {
              "original": "Will it be complete one day?",
              "zh": "有一天它会重新完整吗？"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "david-s-album::The Tramp on the Street": {
    "album": "David's Album",
    "album_year": 1969,
    "title": "The Tramp on the Street",
    "category": "C",
    "songwriters": [
      "Grady Cole",
      "Hazel Cole"
    ],
    "language": "en",
    "theme_zh": "街头流浪汉、拉撒路与耶稣被并置：被抛弃死在街上的人，也曾是某位母亲的宝贝。",
    "interpretation_zh": "Grady与Hazel Cole 1939年首录的乡村福音歌，借《路加福音》拉撒路在富人门前乞讨的比喻开篇，随即把流浪汉与受难的耶稣叠合：两人都被任由死在街上。副歌是最刺人的一笔——他曾是某位母亲的宝贝、曾经俊美年轻、曾被摇着入睡。贝兹版换上新写的末节：战争结束、胜利甜美，穷人的儿子却被留在街上死去；红白蓝的旗帜与街头尸体并置，在1969年直指越南战争。AllMusic称此曲为全碟杰作，清唱开场后福音风琴与乐队才进入。",
    "key_line_original": "left him to die like a tramp",
    "key_line_zh": "他们任他像街头流浪汉一样死去",
    "listening_note_zh": "听开头近乎清唱的段落与风琴进入的时机，庄重感层层叠起。",
    "sources": [
      "https://thestreetspirit.org/2018/08/05/they-left-him-to-die-like-a-tramp-on-the-street-2/",
      "https://bushbanjo.net/hymns/images/tramp_on_street_song.pdf",
      "https://en.wikipedia.org/wiki/David%27s_Album"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "拉撒路不过是个流浪汉，躺在富人门前，乞求一点面包屑充饥，却被任由像街头流浪汉一样死去。圣经比喻被直接搬到现实的街道上。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "他曾是某位母亲的宝贝、某位母亲的儿子，曾经俊美、曾经年轻，曾被母亲摇着哄睡；如今却被任由死在街上。每个无家可归者都曾被人深爱。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "在髑髅地死去的耶稣为世人流尽宝血，肋旁、手脚被刺穿，也被任由像街头流浪汉一样死去——流浪汉的命运与耶稣的受难被画上等号。"
      },
      {
        "label_zh": "第三节（贝兹版末节）",
        "meaning_zh": "贝兹版换上的末节写战争结束、胜利赢得，人人哀悼穷人的儿子；红白蓝与甜美的胜利之下，他们仍被任由死在街上，矛头直指战争的代价。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "暂无正规单曲歌词页（Apple Music《David's Album》专辑页兜底）",
      "url": "https://music.apple.com/ca/album/davids-album-bonus-track/711943518",
      "provider": "Apple Music",
      "version": "Joan Baez album",
      "language": "en",
      "notes": "未找到可信的Shazam/Musixmatch/Genius单曲歌词页，暂链Apple Music专辑页（已核：Joan Baez，1969，含此曲）；贝兹版末节与Hank Williams等版本不同，上站须标注为专辑页兜底。"
    }
  },
  "david-s-album::Poor Wayfaring Stranger": {
    "album": "David's Album",
    "album_year": 1969,
    "title": "Poor Wayfaring Stranger",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "传统灵歌把人生写成穿行悲苦世界的远行，渡过约旦河便是回家与亲人重聚。",
    "interpretation_zh": "这首美国传统灵歌1858年首次见于印刷，作者不详。歌者自称贫穷的远行异乡人，穿行悲苦世界，乌云与陡路在前，却坚信前方有美丽田野、没有疾病与危险；渡过约旦河不是死亡的恐惧，而是回家见父亲、见母亲。在非裔美国人灵歌传统里，渡约旦河也曾暗喻逃向自由。贝兹以小调的哀婉唱它，与全碟的离别主题相扣：远行的人终将回家，只是家在河的另一边。此处按传统文本全译。",
    "key_line_original": "I'm only going over home",
    "key_line_zh": "我只是渡河回家",
    "listening_note_zh": "听小调旋律的下行与副歌的舒展，像乌云散开一线；她的颤音让“回家”既哀伤又安慰。",
    "sources": [
      "https://efolkMusic.org/songs/wayfaring-stranger/",
      "https://en.wikipedia.org/wiki/David%27s_Album"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "美国传统灵歌，1858年首次印刷于Joseph Bever的《Christian Songster》，作者不详，已进入公有领域。歌手常增删见兄弟、见救主等段落，贝兹演唱的段落选择可能与此文本不同。",
      "verse_selection_note_zh": "以下按传统文本两节加两段副歌全译；其他版本常见的增补段落未收入。",
      "source_url": "https://efolkMusic.org/songs/wayfaring-stranger/",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "I am a poor wayfaring stranger",
              "zh": "我是个贫穷的远行异乡人，"
            },
            {
              "original": "While travelling through this world of woe",
              "zh": "正穿行这悲苦的世界；"
            },
            {
              "original": "Yet there's no sickness, toil or danger",
              "zh": "然而在我前往的那个光明世界里，"
            },
            {
              "original": "In that bright world to which I go",
              "zh": "没有疾病、劳苦与危险。"
            }
          ]
        },
        {
          "heading_zh": "副歌（见父亲）",
          "lines": [
            {
              "original": "I'm going there to see my father",
              "zh": "我要去那里见我的父亲，"
            },
            {
              "original": "I'm going there no more to roam",
              "zh": "我要去那里，不再漂泊；"
            },
            {
              "original": "I'm only going over Jordan",
              "zh": "我只是渡过约旦河，"
            },
            {
              "original": "I'm only going over home",
              "zh": "我只是渡河回家。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "I know dark clouds will gather round me",
              "zh": "我知道乌云将聚集在我周围，"
            },
            {
              "original": "I know my way is rough and steep",
              "zh": "我知道我的路崎岖陡峭；"
            },
            {
              "original": "Yet beauteous fields lie just before me",
              "zh": "然而美丽的田野就在我前方，"
            },
            {
              "original": "Where God's redeemed their vigils keep",
              "zh": "上帝所救赎的人在那里守夜。"
            }
          ]
        },
        {
          "heading_zh": "副歌（见母亲）",
          "lines": [
            {
              "original": "I'm going there to see my mother",
              "zh": "我要去那里见我的母亲，"
            },
            {
              "original": "She said she'd meet me when I come",
              "zh": "她说我到时她会来迎我；"
            },
            {
              "original": "I'm only going over Jordan",
              "zh": "我只是渡过约旦河，"
            },
            {
              "original": "I'm only going over home",
              "zh": "我只是渡河回家。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "david-s-album::Just a Closer Walk with Thee": {
    "album": "David's Album",
    "album_year": 1969,
    "title": "Just a Closer Walk with Thee",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "传统福音圣歌的祈求朴素至极：软弱的人只愿日日与主走得更近，直到渡到彼岸。",
    "interpretation_zh": "这首圣歌源于十九世纪美国南方非裔教会，作者不详，1940年经Kenneth Morris整理出版后广为流传，如今已是新奥尔良爵士葬礼的标志曲目。歌词呼应《哥林多后书》“凭信心行走”：我软弱而祢刚强，穿行劳苦与网罗的世界，跌倒时谁分担重担？唯有祢。没有宏大神学，只有“走得更近”的日日祈求。贝兹在纳什维尔乐队伴奏下唱它，福音的亲近感与全碟的分离之痛形成对照——人会分离，与主同行却可日日亲近。",
    "key_line_original": "just a closer walk with Thee",
    "key_line_zh": "只愿与祢走得更近",
    "listening_note_zh": "听她把副歌唱得像日常祈祷而非表演，踏板钢吉他的滑音如陪伴的脚步。",
    "sources": [
      "https://en.wikipedia.org/wiki/Just_a_Closer_Walk_with_Thee",
      "https://hymnlyrics.org/mostpopularhymns/just_a_closer_walk_with_thee.php",
      "https://en.wikipedia.org/wiki/David%27s_Album"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统福音圣歌，作者不详，源于十九世纪美国南方教会，已进入公有领域。不同圣歌集段落顺序略有差异，贝兹演唱的顺序可能与此文本不同。",
      "verse_selection_note_zh": "以下按通行圣歌文本三节加副歌全译；副歌在演唱中每节后重复，此处只译一次。",
      "source_url": "https://en.wikipedia.org/wiki/Just_a_Closer_Walk_with_Thee",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "I am weak, but Thou art strong",
              "zh": "我软弱，但祢刚强；"
            },
            {
              "original": "Jesus, keep me from all wrong",
              "zh": "耶稣，求祢保守我远离一切过犯；"
            },
            {
              "original": "I'll be satisfied as long",
              "zh": "只要我行走时能走在祢身旁，"
            },
            {
              "original": "As I walk, let me walk close to Thee",
              "zh": "我就心满意足。"
            }
          ]
        },
        {
          "heading_zh": "副歌",
          "lines": [
            {
              "original": "Just a closer walk with Thee",
              "zh": "只愿与祢走得更近，"
            },
            {
              "original": "Grant it, Jesus, is my plea",
              "zh": "耶稣，这就是我的祈求；"
            },
            {
              "original": "Daily walking close to Thee",
              "zh": "日日与祢亲近同行，"
            },
            {
              "original": "Let it be, dear Lord, let it be",
              "zh": "愿如此成就，亲爱的主，愿如此成就。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Through this world of toil and snares",
              "zh": "穿行这劳苦与网罗的世界，"
            },
            {
              "original": "If I falter, Lord, who cares?",
              "zh": "主啊，我若跌倒，谁会在意？"
            },
            {
              "original": "Who with me my burden shares?",
              "zh": "谁与我分担重担？"
            },
            {
              "original": "None but Thee, dear Lord, none but Thee",
              "zh": "唯有祢，亲爱的主，唯有祢。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "When my feeble life is o'er",
              "zh": "当我脆弱的生命终结，"
            },
            {
              "original": "Time for me will be no more",
              "zh": "时间对我不再存在；"
            },
            {
              "original": "Guide me gently, safely o'er",
              "zh": "求祢温柔地引领我平安渡过，"
            },
            {
              "original": "To Thy kingdom's shore, to Thy shore",
              "zh": "到达祢国度的彼岸，祢的彼岸。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "david-s-album::Hickory Wind": {
    "album": "David's Album",
    "album_year": 1969,
    "title": "Hickory Wind",
    "category": "C",
    "songwriters": [
      "Gram Parsons",
      "Bob Buchanan"
    ],
    "language": "en",
    "theme_zh": "远离故乡的人在异乡城市里，靠想象山核桃风吹过南卡罗来纳松林来慰藉乡愁。",
    "interpretation_zh": "Gram Parsons与Bob Buchanan 1968年初在从佛罗里达开往洛杉矶的火车上写成此曲，同年由飞鸟乐队收入《Sweetheart of the Rodeo》，成为Parsons的标志作；贝兹次年翻唱，是极早的致敬。歌里南卡罗来纳的高松、童年攀爬的橡树，与远方城市的陌生感对照：年少时什么都有，富贵享乐却填不满，唯有想象山核桃风吹来、唤他回家，才稍感好受。在这张写给即将入狱丈夫的专辑里，“风唤我回家”听来格外切肤。",
    "key_line_original": "callin' me home, hickory wind",
    "key_line_zh": "山核桃风啊，唤我回家",
    "listening_note_zh": "听踏板钢吉他如何模拟风声，贝兹的长音像风穿过松林。",
    "sources": [
      "https://www.gramparsons.com/index.php?page=lyrics",
      "https://en.wikipedia.org/wiki/Hickory_Wind",
      "https://en.wikipedia.org/wiki/David%27s_Album"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "南卡罗来纳有许多高大的松树，他记得童年攀爬过的橡树；如今孤单时，他总假装感受到山核桃风吹过，靠想象把故乡带到身边。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他年少时几乎拥有一切，富贵与享乐应有尽有，却仍不满足；每当山核桃风开始吹、唤他回家，他才觉得好受一些，物质填不满乡愁。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "在遥远的城市里以艰难方式明白麻烦是真的，异乡感无处不在；但山核桃风一吹、唤他回家，他便得到慰藉，风成了与故乡的纽带。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Gram Parsons官方网站）",
      "url": "https://www.gramparsons.com/index.php?page=lyrics",
      "provider": "Gram Parsons official site",
      "version": "Gram Parsons (songwriter)",
      "language": "en",
      "notes": "已核：Gram Parsons官方网站歌词页含Hickory Wind全文；为词曲作者版，贝兹版段落大体相同，须标注版本。"
    }
  },
  "david-s-album::My Home's Across the Blue Ridge Mountains": {
    "album": "David's Album",
    "album_year": 1969,
    "title": "My Home's Across the Blue Ridge Mountains",
    "category": "D",
    "songwriters": [
      "Traditional",
      "A.P. Carter (claim)",
      "Tom Ashley (claim)"
    ],
    "language": "en",
    "theme_zh": "收尾的传统离别歌反复唱着：家在蓝岭山那边，而我再也不指望见到你。",
    "interpretation_zh": "这首阿巴拉契亚传统歌最早可溯至1909年的采集，1925年Kelly Harrell以北卡罗来纳为题首录，卡罗来纳山雀乐队与卡特家族的版本让它定型为蓝岭山；A.P. Carter与Tom Ashley都曾登记为己作，版权归属至今含混，故按不确定类处理。歌词极简：家在山那边、周一清晨离开、怎能不哭、摇着宝宝喂糖、再见了小宝贝，每句重复三遍，末句永远是再也不指望见到你。作为专辑收尾，它把哈里斯入狱的离别唱成山民的古老告别，重复本身就是不舍。",
    "key_line_original": "I never expect to see you anymore",
    "key_line_zh": "我再也不指望见到你",
    "listening_note_zh": "听每句三遍重复的催眠感与末句的决绝，告别被唱得越平静越痛。",
    "sources": [
      "http://balladindex.org/Ballads/Wa124.html",
      "https://secondhandsongs.com/work/222034/all",
      "https://en.wikipedia.org/wiki/David%27s_Album"
    ],
    "verse_sections": [
      {
        "label_zh": "副歌",
        "meaning_zh": "他的家在蓝岭山那边，一遍遍重复着同一句话，末尾落到决绝的告别：再也不指望见到你。山的阻隔既是地理，也是命运的距离。"
      },
      {
        "label_zh": "第一节",
        "meaning_zh": "他将在周一清晨离开这里，重复的宣告像在说服自己；离开的日子定得越具体，末句的永别就越沉重，日常细节与诀别并置。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他问自己怎能忍住不哭，又唱摇着宝宝、喂她吃糖的画面；亲昵的家庭日常与永别交叠，越是温柔的记忆，越衬出离别的残酷。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他向小宝贝道再见，一遍遍重复，仍以再也不指望见到你收束。作为全碟最后一首，古老的山歌告别与哈里斯入狱的现实重叠在一起。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "暂无正规单曲歌词页（Apple Music《David's Album》专辑页兜底）",
      "url": "https://music.apple.com/ca/album/davids-album-bonus-track/711943518",
      "provider": "Apple Music",
      "version": "Joan Baez album",
      "language": "en",
      "notes": "未找到可信的Shazam/Musixmatch/Genius单曲歌词页，暂链Apple Music专辑页（已核：Joan Baez，1969，含此曲）；上站须标注为专辑页兜底。"
    }
  },
  "one-day-at-a-time::Sweet Sir Galahad": {
    "album": "One Day at a Time",
    "album_year": 1970,
    "title": "Sweet Sir Galahad",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "贝兹写给妹妹米米·法里尼亚的歌：丧夫之后，新的爱人如骑士般出现，悲伤未消，黎明已至。",
    "interpretation_zh": "这是贝兹最早广为人知的自创曲之一，1969年已在伍德斯托克演唱。米米的第一任丈夫、作家理查德·法里尼亚1966年死于摩托车事故；后来音乐制作人米兰·梅尔文追求她，夜里从窗户进入她的房间，两人1968年在 Big Sur 民谣节结婚。贝兹把这段真实求爱写成中世纪骑士故事，却始终把目光放在妹妹身上：她白天强颜欢笑、夜里哭泣，担心自己生得太晚、什么都做不好。骑士并不拯救谁，只是陪伴；副歌向“他们日子的黎明”举杯，祝福的是她重新开始的权利。",
    "key_line_original": "here's to the dawn of their days",
    "key_line_zh": "为他们日子的黎明干杯。",
    "listening_note_zh": "听贝兹指弹吉他如何像流水一样托着叙事，以及副歌的哼唱如何把祝福唱得轻而不煽情。",
    "sources": [
      "https://en.wikipedia.org/wiki/Sweet_Sir_Galahad",
      "https://faroutmagazine.co.uk/joan-baez-wedding-gift-sister/",
      "https://en.wikipedia.org/wiki/One_Day_at_a_Time_(Joan_Baez_album)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "月夜里，“加拉哈德”从窗户进来，握住她的手，说她工作得太辛苦了。自从亡夫离世，她白天与人说笑，到了晚上却总忍不住哭泣，强撑与悲伤并存。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "叙述者为两人的新日子举杯，祝愿黎明到来。祝福出现得很早，像姐姐先一步替妹妹相信：生活还可以重新开始。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "她靠在他膝边放下笑容，诉说三年的悲伤与自我怀疑：怕命运迟到，怕自己生得太晚，怕做什么都会失败。他的回应不是劝慰，而是倾听。"
      },
      {
        "label_zh": "第三节与结尾",
        "meaning_zh": "八个月后叙述者再见到她，他的手臂环着她，泪痕被笑意抚平，笑容终于能停留。两人如新婚伴侣走向新生活，副歌的黎明至此落到实处。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/us/album/one-day-at-a-time/712176313",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "one-day-at-a-time::No Expectations": {
    "album": "One Day at a Time",
    "album_year": 1970,
    "title": "No Expectations",
    "category": "C",
    "songwriters": [
      "Mick Jagger",
      "Keith Richards"
    ],
    "language": "en",
    "theme_zh": "一首蓝调式的告别：爱与财富都已失去，叙述者只求被送上火车或飞机，不再指望重回此地。",
    "interpretation_zh": "这是滚石乐队1968年专辑《Beggars Banquet》中的歌，由贾格尔与理查兹创作，布莱恩·琼斯的滑棒吉他是原版的灵魂；琼斯次年去世后，歌词更像一首挽歌。贝兹在纳什维尔把它唱成乡村民谣：没有摇滚的颓废姿态，只有清亮嗓音与克制的伴奏，反而让“不再期待”显得更决绝。放在丈夫入狱的专辑里，它不只是失恋歌，也像对一个时代的告别——爱如音乐，来过又消失，人只能带着空空的心继续上路。",
    "key_line_original": "I've got no expectations",
    "key_line_zh": "我已不再抱任何期待。",
    "listening_note_zh": "留意贝兹如何把滚石的蓝调拖腔收成平稳的民谣线条，钢弦与踏板钢吉他替代了原版滑棒的哭腔。",
    "sources": [
      "https://americansongwriter.com/the-1968-rolling-stones-ballad-covered-by-johnny-cash-a-decade-later/",
      "https://en.wikipedia.org/wiki/One_Day_at_a_Time_(Joan_Baez_album)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "叙述者请人把他送到车站、送上火车，因为他不再指望还会经过这里。开场即是告别，没有挽留的余地。火车的方向不重要，重要的是离开本身。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他说自己曾经富有，如今一贫如洗，却从未像现在这样难受。失去的不只是钱，更是曾经拥有过的人生。贫穷在这里更多是心灵的空荡。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他形容对方的心像钻石，却把珍珠抛给不懂珍惜的人；看着她离开，连他的安宁也被一并带走。责备里仍藏着未熄的眷恋。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "爱被比作溅在石头上的水、又比作音乐：来过，响过，然后消失。短暂本身成了这段关系的全部真相。消失得越干净，回忆越刺痛。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "他改请人把他送到机场、送上飞机，重复“不再期待”。交通工具换了，决心没变：离开，不回头。期待归零，反而成了自由。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，Joan Baez 版）",
      "url": "https://music.apple.com/us/album/no-expectations/712176313?i=712176455&uo=4",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "未找到滚石官方单曲歌词页；此为贝兹版单曲页。"
    }
  },
  "one-day-at-a-time::Long Black Veil": {
    "album": "One Day at a Time",
    "album_year": 1970,
    "title": "Long Black Veil",
    "category": "C",
    "songwriters": [
      "Marijohn Wilkin",
      "Danny Dill"
    ],
    "language": "en",
    "theme_zh": "一名男子宁愿被处死也不肯说出不在场证明，因为那晚他与最好的朋友的妻子在一起；她此后披着长黑纱夜访他的坟墓。",
    "interpretation_zh": "这首1959年的乡村叙事歌由丹尼·迪尔与玛丽约翰·威尔金创作，莱夫蒂·弗里泽尔首唱并打入乡村榜第6位。作者把一桩未破的谋杀案新闻、蒙面女子探访瓦伦蒂诺墓地的传说与福音歌的庄严感拼在一起，写出一首“瞬间民谣”——听起来像流传百年，其实是精心制作的新歌。贝兹早在1963年现场专辑中就唱过它，1970年以纳什维尔编曲重录。她的女声让这个男人的沉默更显怪异而动人：荣誉、欲望与死亡缠在一起，黑纱女子成了唯一守墓的人。",
    "key_line_original": "she walks these hills in a long black veil",
    "key_line_zh": "她披着长长的黑纱走过这些山丘。",
    "listening_note_zh": "听副歌里踏板钢吉他如何像夜风一样呜咽，与贝兹平稳的叙述形成对照。",
    "sources": [
      "https://en.wikipedia.org/wiki/Long%20Black%20Veil",
      "https://americansongwriter.com/the-meaning-behind-the-song-long-black-veil-lefty-frizzell/",
      "https://balladindex.org/Ballads/DTlgblve.html"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "十年前一个寒冷的夜晚，镇公所灯下有人被杀，目击者都说逃走的凶手长得很像叙述者。他从坟墓里开口讲这个故事。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "法官给他活命的机会：只要说出不在场证明就能免死。他一言不发，因为那晚他正与最好的朋友的妻子在一起。沉默是他最后的忠诚。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "她披着长黑纱走过山丘，在夜风哀号时探访他的坟墓。没有人知道、没有人看见，只有死去的他知道。黑纱成了她无声的告白。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "绞刑架高高耸立，她站在人群中没有流泪；但深夜寒风呜咽时，她披着黑纱在他骨骸上哭泣，秘密至死未泄。秘密与他一起入土。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/us/album/one-day-at-a-time/712176313",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "one-day-at-a-time::Ghetto": {
    "album": "One Day at a Time",
    "album_year": 1970,
    "title": "Ghetto",
    "category": "C",
    "songwriters": [
      "Homer Banks",
      "Bonnie Bramlett",
      "Bettye Crutcher"
    ],
    "language": "en",
    "theme_zh": "从贫民窟内部看生活：日常的声响与争吵、出生即被限定的命运，以及“再也不要贫民窟”的决心。",
    "interpretation_zh": "这首歌出自孟菲斯 Stax 唱片的创作圈：霍默·班克斯、贝蒂·克鲁彻与邦妮·布拉姆利特署名（部分版本还列德莱尼·布拉姆利特），Staple Singers 与 Delaney & Bonnie 都录过。贝兹把它带进纳什维尔乡村编曲，是一次大胆的跨界——当时乡村乐常被联想为保守政治，民谣歌手唱灵魂乐的贫民窟叙事，本身就是表态。她不模仿黑人歌手的唱腔，而是以民谣叙述者的克制讲述：贫穷不是背景板，而是从出生起就替人划定边界的制度。",
    "key_line_original": "there won't be no more ghetto for me",
    "key_line_zh": "对我来说，再也不会有贫民窟了。",
    "listening_note_zh": "听乡村乐器如何托起一首灵魂乐歌曲，贝兹的克制与原版的福音式爆发形成鲜明对照。",
    "sources": [
      "https://en.wikipedia.org/wiki/Bettye_Crutcher",
      "https://www.udiscovermusic.com/news/stax-staffer-pioneering-songwriter-bettye-crutcher-dies/",
      "https://en.wikipedia.org/wiki/One_Day_at_a_Time_(Joan_Baez_album)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "歌从贫民窟的日常声景写起：一天将尽时前廊传来点唱机与邻里咖啡馆的声音，正午有邻居争吵、孩子打破玻璃，贫困有具体的声音与气味。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "叙述者点破命运的荒谬：只因生为穷人的孩子，人们便说贫民窟是你唯一该待的地方。出身被当成判决，人生还没开始就被限定。"
      },
      {
        "label_zh": "副歌与结尾",
        "meaning_zh": "他反复宣告：再也不会有贫民窟了。这不是对现状的描述，而是决心与预言——拒绝接受出生地即命运的安排，要走出去，也要让它消失。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，The Staple Singers 版）",
      "url": "https://music.apple.com/gb/song/the-ghetto/1488849996",
      "provider": "Apple Music",
      "version": "The Staple Singers 版（原唱之一）",
      "language": "en",
      "notes": "贝兹版歌词与原版大体相同；署名在该页还包括 Delaney Bramlett，与本专辑署名略有出入。"
    }
  },
  "one-day-at-a-time::Carry It On": {
    "album": "One Day at a Time",
    "album_year": 1970,
    "title": "Carry It On",
    "category": "D",
    "songwriters": [
      "Gil Turner"
    ],
    "language": "en",
    "theme_zh": "一首民权运动的坚持之歌：身边有人同行、心里有声音催促、有些话必须说出口——把火炬传下去。",
    "interpretation_zh": "作者吉尔·特纳（1933—1974）是格林尼治村的民谣歌手、《Broadside》杂志共同编辑，也是第一个演唱迪伦《Blowin' in the Wind》的人。《Carry It On》是他最知名的歌，被视为民权颂歌，朱迪·柯林斯与贝兹都唱过；1970年关于贝兹与哈里斯的纪录片也以此为名。需注意署名出入：本专辑曲目表列“Pete Seeger, Gil Turner”，但纪录片原声专辑、AFI 目录与特纳传记资料均只署特纳一人，西格更可能是演唱者而非作者。本站按特纳一人署名，并在此注明。",
    "key_line_original": "carry it on",
    "key_line_zh": "把它传下去，坚持下去。",
    "listening_note_zh": "听小提琴与踏板钢吉他如何把一首街头合唱的歌带进纳什维尔录音室，副歌的重复本身就是口号。",
    "sources": [
      "https://en.wikipedia.org/wiki/Gil_Turner",
      "https://catalog.afi.com/Film/20694-CARRY-IT-ON",
      "https://en.wikipedia.org/wiki/One_Day_at_a_Time_(Joan_Baez_album)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "叙述者感到身边有人并肩而行、心里有声音在说话、有一句话必须说出口，于是号召把这份坚持传下去。行动始于内心的催促。"
      },
      {
        "label_zh": "中间段落",
        "meaning_zh": "歌曲以近乎圣歌的重复推进：无论面对什么阻力，都要继续走、继续说。具体的敌人没有被点名，因为这首歌要适用于每一次抗争。"
      },
      {
        "label_zh": "副歌与结尾",
        "meaning_zh": "“把它传下去”反复回响，既是给同行者的鼓励，也是给后来者的托付。火炬不属于某一个人，传下去本身就是胜利的一部分。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/us/album/one-day-at-a-time/712176313",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "one-day-at-a-time::Take Me Back to the Sweet Sunny South": {
    "album": "One Day at a Time",
    "album_year": 1970,
    "title": "Take Me Back to the Sweet Sunny South",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "离乡者对南方故土的怀念：想回到出生地，看看还剩下什么，哪怕亲人多已长眠地下。",
    "interpretation_zh": "与此歌相关的早期版本见于1853年，署名布鲁姆菲尔德（同名老歌的源流有争议），后在民间流传中成为传统歌曲，蓝草与民谣歌手世代传唱。贝兹1969年在伍德斯托克唱过它，专辑中与杰弗里·舒特勒夫合唱。歌的表面是思乡：橘子树、模仿鸟、河边花香；底里却是死亡——小路长草、老屋无存、童年好友所剩无几，归乡更像赴一场与亡者的约。歌中“主人”一词留下奴隶制时代的痕迹，提醒听者：这份乡愁来自一个并不甜美的南方。本站提供完整中文翻译。",
    "key_line_original": "take me back to the sweet sunny south",
    "key_line_zh": "带我回到那甜美的阳光南方。",
    "listening_note_zh": "听贝兹与舒特勒夫的二重唱如何像老式乡村二重唱一样交叠，轻快的节奏与歌词的哀伤形成反差。",
    "sources": [
      "https://balladindex.org/Ballads/LA23.html",
      "https://www.deaddisc.com/songs/Sweet_Sunny_South.htm",
      "https://en.wikipedia.org/wiki/One_Day_at_a_Time_(Joan_Baez_album)"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "与此歌相关的早期版本可追溯到1853年，署名威廉·利奇·布鲁姆菲尔德（William Leach Bloomfield）；民谣索引提醒，同名的两首老歌在流传中常被混淆，确切源流仍有争议，后成为流传甚广的传统歌曲，贝兹在专辑中署为 Traditional，并与杰弗里·舒特勒夫合唱。歌词以离乡者的口吻怀念南方故土：橘子树、模仿鸟、已故的亲人。需注意，歌中提及“主人”（massa）的段落带有奴隶制时代的印记，是理解这首老歌历史语境时不应回避的部分。本站译文依据下方公开流传的传统文本，与贝兹演唱版本在个别词句与段落顺序上可能略有出入。",
      "verse_selection_note_zh": "译文按公开传统文本的段落顺序完整译出，包括提及“主人”的末段，以保留原歌的历史面貌；贝兹版演唱时段落取舍与个别用词可能不同（如 wife and children / dear ones 等异文）。",
      "source_url": "https://www.deaddisc.com/songs/Sweet_Sunny_South.htm",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Take me back to the place where I first saw the light",
              "zh": "带我回到我第一次看见光明的地方"
            },
            {
              "original": "To the sweet sunny south, take me home",
              "zh": "回到那甜美的阳光南方，带我回家"
            },
            {
              "original": "Where the mocking birds sing me to rest every night",
              "zh": "那里模仿鸟每夜唱着歌哄我安睡"
            },
            {
              "original": "Oh why was I tempted to roam",
              "zh": "啊，我为什么曾被诱惑去漂泊"
            },
            {
              "original": "I think with regret of the dear home I left",
              "zh": "我满怀悔意想起离开的亲爱家园"
            },
            {
              "original": "Of the warm hearts that sheltered me there",
              "zh": "想起曾庇护我的那些温暖的心"
            },
            {
              "original": "Of wife and of dear ones of whom I'm bereft",
              "zh": "想起妻子和亲人，我已与他们失散"
            },
            {
              "original": "For the old place again I do sigh",
              "zh": "我为那旧地方再次叹息"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Take me back to the place where the orange trees grow",
              "zh": "带我回到橘子树生长的地方"
            },
            {
              "original": "To my cot in the evergreen shade",
              "zh": "回到常青树荫下的小屋"
            },
            {
              "original": "Where the flowers from the river's green margin do grow",
              "zh": "河边绿岸上的花儿在那里开放"
            },
            {
              "original": "And spread their sweet scent through the glade",
              "zh": "把甜香洒满林间空地"
            },
            {
              "original": "Oh the path to our cottage they say has grown green",
              "zh": "听说通往我们小屋的小路已长满青草"
            },
            {
              "original": "And the place is quite lonely around",
              "zh": "那地方四周已十分冷清"
            },
            {
              "original": "I know that the smiles and the forms that I've seen",
              "zh": "我知道我曾见过的笑容与身影"
            },
            {
              "original": "Now lie in the dark mossy ground",
              "zh": "如今都躺在幽暗的苔藓地里"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Take me back, let me see, what is left that I knew",
              "zh": "带我回去，让我看看还剩下什么熟悉的"
            },
            {
              "original": "Can it be that the old house is gone",
              "zh": "难道老房子已经不在了吗"
            },
            {
              "original": "Dear friends of my childhood indeed must be few",
              "zh": "童年的好友想必已所剩无几"
            },
            {
              "original": "And I must face death all alone",
              "zh": "而我必须独自面对死亡"
            },
            {
              "original": "But yet I'll return to the place of my birth",
              "zh": "但我仍要回到出生的地方"
            },
            {
              "original": "Where the children have played round the door",
              "zh": "孩子们曾在门边玩耍"
            },
            {
              "original": "And they gathered wild blossoms that grew round the path",
              "zh": "采摘小路边生长的野花"
            },
            {
              "original": "That'll echo our footsteps no more",
              "zh": "那小路再也不会回响我们的脚步"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "Take me back to the place where my little one sleeps",
              "zh": "带我回到我的孩子安睡的地方"
            },
            {
              "original": "For old massa lies buried close by",
              "zh": "老主人就埋在不远处"
            },
            {
              "original": "Oh the graves of my loved ones I long for to weep",
              "zh": "啊，我渴望在亲人的坟前哭泣"
            },
            {
              "original": "And among them to rest when I die",
              "zh": "死后与他们一起安息"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "one-day-at-a-time::Seven Bridges Road": {
    "album": "One Day at a Time",
    "album_year": 1970,
    "title": "Seven Bridges Road",
    "category": "C",
    "songwriters": [
      "Steve Young"
    ],
    "language": "en",
    "theme_zh": "南方月夜下的一条路与一段爱：星空、苔藓、七座桥，和一个总想离开又回望的人。",
    "interpretation_zh": "史蒂夫·扬1969年发表此歌，写的是阿拉巴马州蒙哥马利城外的伍德利路——一条穿过七座桥的乡间土路，他年轻时常与朋友夜里去那里。扬说自己只是写“一个女孩和南阿拉巴马的一条路”，却也承认数字七带有神秘意味。这首歌后来被伊恩·马修斯与老鹰乐队唱成多声部和声名曲；贝兹与舒特勒夫的版本更早，也更朴素：两个声音、一把吉他，像在月夜里边走边唱。爱在这里有两种形态——温顺的与野性的，而叙述者心里总有一部分想转身逃走。",
    "key_line_original": "there are stars in the southern sky",
    "key_line_zh": "南方天空中有星星。",
    "listening_note_zh": "听两人和声如何模拟夜路的开阔感；与老鹰乐队后来的五声部版本对比，更能听出贝兹版的私密。",
    "sources": [
      "https://en.wikipedia.org/wiki/Seven_Bridges_Road",
      "https://www.alancackett.com/steve-young-cmi-cult-corner",
      "https://en.wikipedia.org/wiki/One_Day_at_a_Time_(Joan_Baez_album)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "南方的天空有星星，越往南走越明亮；月光下树上垂着苔藓，路就通向七座桥。风景先于人物登场，爱意被安放在这片夜色里。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "叙述者说自己爱过对方：像爱婴儿、像爱孤单的孩子，既温顺又野性。两种爱并存，亲密里始终带着不安分。爱意因此始终带着张力。"
      },
      {
        "label_zh": "桥段",
        "meaning_zh": "他承认自己心里总有一部分想转身离开，像孩子一样在温暖星空下奔跑。逃离的冲动与留恋同样真实。这正是歌中最诚实的一刻。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "他再次望向南方的星星，说若对方决定离开，这条路仍留着蜂蜜般的甜味。告别被说得很轻，像一句祝福。甜味留在路的尽头。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/us/album/one-day-at-a-time/712176313",
      "provider": "Apple Music",
      "version": "Joan Baez 与 Jeffrey Shurtleff 合唱版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "one-day-at-a-time::Jolie Blonde": {
    "album": "One Day at a Time",
    "album_year": 1970,
    "title": "Jolie Blonde",
    "category": "D",
    "songwriters": [
      "Traditional"
    ],
    "language": "fr",
    "theme_zh": "卡真法语传统华尔兹“漂亮的金发姑娘”：她离开了他、回到家人身边、投入另一个人的怀抱；贝兹版为器乐演奏。",
    "interpretation_zh": "《Jolie Blonde》（又作 Jole Blon）被誉为“卡真国歌”，旋律源于1900年之前。1929年布鲁兄弟以《Ma blonde est partié》录下最早版本；阿梅代·布鲁通常被署为作者，但妹妹克莱奥玛据说写了歌词，丹尼斯·麦吉则称安热拉斯·勒热纳在一战时已有更早的《寡妇的女儿》。1946年哈里·肖特的法语版使它风靡全美。重要更正：贝兹在本专辑中的版本是器乐曲——她并不演唱，纳什维尔乐手以小提琴等乐器欢快地演奏这首华尔兹，这在她的专辑里颇为罕见。因此本站按法语原歌介绍其大意，并链接法语原文。",
    "key_line_original": "jolie blonde, jolie fille",
    "key_line_zh": "漂亮的金发姑娘，漂亮的女孩。",
    "listening_note_zh": "这首没有贝兹的歌声：听小提琴如何领奏这首三拍子华尔兹，它是全碟最轻快的一次喘息。",
    "sources": [
      "https://en.wikipedia.org/wiki/Jole_Blon",
      "https://64parishes.org/entry/jolie-blonde",
      "https://efolkMusic.org/songs/jolie-blonde/"
    ],
    "verse_sections": [
      {
        "label_zh": "法语原歌·第一节",
        "meaning_zh": "歌手呼唤“漂亮的金发姑娘、亲爱的小姑娘”，说她离开了他、跟另一个人去了路易斯安那乡下，语气既埋怨又不舍。"
      },
      {
        "label_zh": "法语原歌·第二节",
        "meaning_zh": "他问她怎能这样对待“可怜的爸爸”（亲昵的自称），把他独自留下；他自问还能有什么希望、什么未来。华尔兹的轻快与词意形成反差。"
      },
      {
        "label_zh": "法语原歌·结尾",
        "meaning_zh": "他再次呼唤她，说她终将为自己的选择感到可怜。传统版本各异，有的版本最后转为洒脱：世上不止她一个漂亮姑娘。"
      },
      {
        "label_zh": "贝兹版说明",
        "meaning_zh": "贝兹版为器乐演奏，无演唱歌词；以上大意对应卡真法语传统唱词，并非她在本曲中唱出的内容。听者可对照法语唱词想象旋律中的故事。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "法语原文歌词（Early Cajun Music，Harry Choates 1946 年版）",
      "url": "https://earlycajunmusic.blogspot.com/2014/11/jole-blon-harry-choates.html",
      "provider": "Early Cajun Music",
      "version": "Harry Choates 法语版（传统唱词）",
      "language": "fr",
      "notes": "贝兹版为器乐曲，无歌词；此链接为卡真法语传统唱词，供了解原歌内容。"
    }
  },
  "one-day-at-a-time::Joe Hill": {
    "album": "One Day at a Time",
    "album_year": 1970,
    "title": "Joe Hill",
    "category": "C",
    "songwriters": [
      "Alfred Hayes",
      "Earl Robinson"
    ],
    "language": "en",
    "theme_zh": "梦中见到已被处死的工会组织者乔·希尔，他说自己从未死去——只要工人在罢工与组织，他就在那里。",
    "interpretation_zh": "乔·希尔是瑞典裔美国工会组织者与歌曲作者，1915年在犹他州以谋杀罪被枪决，工会圈普遍认为他是被陷害的。阿尔弗雷德·海斯写下诗作《昨夜我梦见乔·希尔》，厄尔·罗宾逊1936年为之谱曲（1938年登记版权），保罗·罗伯逊唱遍世界。贝兹1969年在伍德斯托克演唱此歌，此时丈夫正因拒服兵役入狱，歌中“枪杀杀不死一个人”的信念与她的处境彼此呼应。她唱得像圣歌：梦境不是逃避，而是把死者请回来给生者壮胆。",
    "key_line_original": "I never died, says he",
    "key_line_zh": "他说：我从未死去。",
    "listening_note_zh": "听贝兹如何用近乎咏叹的长音处理每节末尾的重复句，让对话感变成宣言。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joe_Hill_(song)",
      "https://www.songofamerica.net/song/joe-hill",
      "http://www.historylink.org/File/2029"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "叙述者梦见乔·希尔活生生站在面前，惊讶地说你已死了十年；乔·希尔回答：我从未死去。梦境与现实的界线被一句话打破。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他提起盐湖城的审判：他们以谋杀罪陷害你。乔·希尔平静地否认死亡，仿佛判决从未真正生效。法庭的判决被梦境推翻。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "叙述者说铜矿老板们枪杀了你；他回答，杀死一个人需要的远不止枪炮。肉体可以被消灭，信念不能。这句话是全歌的信条。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "他站在那里微笑着说，他们忘记杀死的东西，后来继续组织工人。他的死反而成了运动的种子。组织工作成为他的复活。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "从圣地亚哥到缅因，每座矿山与工厂里，只要工人在罢工与组织，就能找到乔·希尔；梦境首尾呼应，他仍活着。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Joan Baez 版）",
      "url": "https://www.shazam.com/song/1425153663/joe-hill",
      "provider": "Shazam",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": ""
    }
  },
  "one-day-at-a-time::A Song for David": {
    "album": "One Day at a Time",
    "album_year": 1970,
    "title": "A Song for David",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "贝兹写给狱中丈夫大卫·哈里斯的歌：抱着婴儿在石门边等待，相信同一片星空下两人都是生活的囚徒。",
    "interpretation_zh": "哈里斯因拒绝征兵被判三年、实际服刑二十个月；贝兹在1969年底生下儿子加布里埃尔，独自抱着婴儿等待。这首歌是她最早的自创曲之一，1969年已在 Big Sur 民谣节演唱。歌里没有控诉，只有等待的日常：月亮升起、季节流转、花会在他归来那天开放。她把自己也称为囚徒——“你天空的星星也是我天空的星星，我们都是这生活的囚徒”——监狱的墙因此被写成所有人共同的处境，而等待成为一种主动的忠诚。",
    "key_line_original": "both prisoners of this life are we",
    "key_line_zh": "我们都是这生活的囚徒。",
    "listening_note_zh": "听全碟最长的一首如何以摇篮曲般的律动推进，贝兹的嗓音在“星星”一段轻轻打开。",
    "sources": [
      "https://en.wikipedia.org/wiki/One_Day_at_a_Time_(Joan_Baez_album)",
      "https://www.smithsonianmag.com/arts-culture/folk-icon-joan-baez-sings-a-song-of-herself-180983010/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "她说自己会在心里守在石门边，怀中的小婴儿安睡；月亮一次次升起，岁月变晚，但两人的爱会守住。朋友会来、纽带会断，季节照常流转。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "她望向星空：你天空的星星也是我的星星，我们都是这生活的囚徒，在同一片动荡的水域里度过时光——你、囚犯们和我。重要的是知道自己是谁，而非身在何处。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "她许诺山丘与小柳树都会为他留着，过去种下的花将在他归来那天开放。她对玩耍的婴儿说，父亲会乘风回到他们心里；在此之前，她会坐在石门边等待，孩子在树下起舞。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/us/album/one-day-at-a-time/712176313",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "one-day-at-a-time::(I Live) One Day at a Time": {
    "album": "One Day at a Time",
    "album_year": 1970,
    "title": "(I Live) One Day at a Time",
    "category": "C",
    "songwriters": [
      "Willie Nelson"
    ],
    "language": "en",
    "theme_zh": "威利·纳尔逊的处世哲学：一次过一天、一次做一个梦，昨天已死、明天盲目，只活在今天。",
    "interpretation_zh": "这首歌由威利·纳尔逊创作，收录于他1965年的专辑《Country Willie》，贝兹与舒特勒夫合唱的版本为专辑收尾并成为标题来源。需澄清一个常见混淆：玛丽约翰·威尔金与克里斯·克里斯托弗森1974年另有一首同名福音歌《One Day at a Time》，与本曲无关，本曲作者只有纳尔逊一人。在丈夫入狱、独自育儿的处境里，这首歌对贝兹想必不只是乡村小调：不问要等多久、不计划停留多久，把漫长的刑期切成一天一天来过。燕子追逐阳光的意象，让坚持带上了一点自由的影子。",
    "key_line_original": "I live one day at a time",
    "key_line_zh": "我一次只过一天。",
    "listening_note_zh": "听贝兹与舒特勒夫的二重唱如何像对话一样交替，副歌的重复正是歌词所说的活法。",
    "sources": [
      "https://en.wikipedia.org/wiki/One_Day_at_a_Time",
      "https://en.wikipedia.org/wiki/One_Day_at_a_Time_(Joan_Baez_album)"
    ],
    "verse_sections": [
      {
        "label_zh": "副歌",
        "meaning_zh": "叙述者宣告自己的活法：一次过一天、一次做一个梦；昨天已经死去，明天一片盲目，所以只活在今天。这正是专辑标题的由来。"
      },
      {
        "label_zh": "第一节",
        "meaning_zh": "他回到家，惊讶于对方的惊讶，说你不知道你不在时我多想你；不要问我打算停留多久，我从未想过——因为我一次只过一天。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "一只燕子飞过阴云密布的天空，寻找高处的一片阳光；不要问我要跟随它多久，也许我来不及，但我仍一次只过一天。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/us/album/one-day-at-a-time/712176313",
      "provider": "Apple Music",
      "version": "Joan Baez 与 Jeffrey Shurtleff 合唱版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "blessed-are::Blessed Are...": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "Blessed Are...",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "借《圣经》“有福了”的句式，为单程旅行者、夜行者、淋雨者与失去孩子的亲人祝福。",
    "interpretation_zh": "这是贝兹为专辑写的标题曲，也是她作为词曲作者日渐成熟的标志。歌名呼应登山宝训的“有福了”，被祝福的却不是成功者，而是拿着单程票走在单行道上的人、在上帝影子下睡去的午夜骑手、望着雨水想起痛苦的徒步者，以及早逝年轻人的血亲。雨、风、雪山野鹿与撞向天堂之墙的鸟提醒听者：降临到一人身上的，终将降临到所有人。结尾她请人收留哭泣的父母，让眼泪得到安抚。祝福在这里不是奖赏，而是陪伴受苦者的姿态。",
    "key_line_original": "what comes to one must come to us all",
    "key_line_zh": "降临到一人身上的，终将降临到我们所有人身上。",
    "listening_note_zh": "听她如何把一串“有福了”唱得平静而不布道，乡村乐队的托举让祝福像行进中的队伍。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blessed_Are...",
      "https://en.debaser.it/joan-baez/blessed-are/review",
      "https://www.allmusic.com/album/blessed-are-mw0000119269"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "她先祝福单程票的持有者与午夜骑手：前者在无法回头的路上前行，后者在上帝的影子下安睡。人生被写成一条只能向前走的路，信仰是夜里的遮蔽。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "祝福转向淋雨的徒步者与早逝者的亲人。前者亲身尝过痛苦、思索报应，后者来不及陪年轻人走完尘世。受苦本身被郑重看见，不被解释掉。"
      },
      {
        "label_zh": "中间段",
        "meaning_zh": "雨会来、风会吹，野鹿倒在山雪里，鸟儿撞向天堂的墙。自然意象把个人命运放大：没有人能独善其身，苦难与死亡是共同的处境，祝福因此先落在最容易被忽略的人身上。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "她说你我也在这条单行道上，路的另一边是喜乐与希望之水深流的金色山谷。若遇见为亡子哭泣的父母，请收留他们，因为他们的眼泪也是有福的。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/ca/album/blessed-are-bonus-track-version/712163211",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "blessed-are::The Night They Drove Old Dixie Down": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "The Night They Drove Old Dixie Down",
    "category": "C",
    "songwriters": [
      "Robbie Robertson"
    ],
    "language": "en",
    "theme_zh": "内战末期一个南方穷白人铁路工人的自述：饥饿、弟弟战死与故土陷落，副歌却像节日合唱。",
    "interpretation_zh": "罗比·罗伯逊为乐队The Band写的这首歌1969年发表，利文·赫尔姆主唱；贝兹1971年的翻唱成为她最大的单曲成功，美国流行榜第3位、英国第6位。她当年是听唱片学歌、没看过印刷歌词，唱错了几处：把斯通曼骑兵听成“许多骑兵”，把罗伯特·E·李唱得像一艘船，后来演出时改回原词。歌中主人公维吉尔·凯恩是虚构的丹维尔铁路工人，弟弟十八岁死于北方士兵之手。贝兹明亮的大合唱让挽歌带上庆典感，这正是它走红也惹争议的原因。",
    "key_line_original": "the night they drove old Dixie down",
    "key_line_zh": "他们攻陷旧南方迪克西的那一夜。",
    "listening_note_zh": "听副歌里她从录音室里召集的大合唱如何涌起，与主歌的个人叙述形成人群与个体的对照。",
    "sources": [
      "https://americansongwriter.com/remembering-when-joan-baez-messed-up-the-lyrics-to-a-classic-by-the-band-and-walked-away-with-her-biggest-hit-in-1971/",
      "https://theband.hiof.no/albums/blessed_are.html",
      "https://en.wikipedia.org/wiki/Blessed_Are..."
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "维吉尔·凯恩在丹维尔铁路工作，直到北方骑兵来拆毁铁轨。1865年冬天他们饥饿濒死，里士满陷落的那一刻他记得清清楚楚。战争先以生计被毁的方式到来。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "“他们攻陷迪克西的那一夜”钟声响起、人群歌唱，只剩下无词的哼唱。败亡被唱成一场众人参与的仪式，欢腾与哀伤难以分辨，哼唱代替了说不出口的话。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "回到田纳西的妻子身边，她喊他来看罗伯特·E·李经过。他不介意劈柴、不在乎钱作废，只说人们可以拿走所需，却不该夺走最好的东西。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他像父亲一样靠劳动生活，弟弟却在十八岁时以叛军身份战死。他对着脚下的泥土发誓：一个凯恩倒下后，再也扶不起来。家族的伤口就此定型。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，Joan Baez 版）",
      "url": "https://music.apple.com/us/album/the-night-they-drove-old-dixie-down/711619430?i=711619575&uo=4",
      "provider": "Apple Music",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": "此为贝兹版单曲页（出自精选集条目）；与本专辑录音为同一时期版本，个别听错的词以贝兹演唱为准。"
    }
  },
  "blessed-are::Salt of the Earth": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "Salt of the Earth",
    "category": "C",
    "songwriters": [
      "Mick Jagger",
      "Keith Richards"
    ],
    "language": "en",
    "theme_zh": "为辛勤劳动者、出身低微者与普通士兵举杯，同时讽刺让他们失望的领袖与政客。",
    "interpretation_zh": "这是滚石乐队1968年专辑《Beggars Banquet》的收尾曲，歌词主要出自米克·贾格尔，据说受约翰·列侬影响，想写一首工人阶级的颂歌；基思·理查兹罕见地唱了开头。标题“大地之盐”出自《马太福音》登山宝训。歌里既有真诚的敬意，也有明星的疏离：唱者承认人群在他眼中陌生如灰黑白的旋涡。贝兹在纳什维尔把它唱成乡村福音，少了摇滚的自嘲，多了民谣歌手的郑重——为普通人举杯，对她而言从来不是姿态。",
    "key_line_original": "let's drink to the salt of the earth",
    "key_line_zh": "让我们为大地之盐——普通劳动者——干杯。",
    "listening_note_zh": "听贝兹如何把滚石的福音式结尾收进乡村编曲，和声一起涌起时像一场小型集会。",
    "sources": [
      "https://en.wikipedia.org/wiki/Salt_of_the_Earth_(song)",
      "https://en.wikipedia.org/wiki/Blessed_Are..."
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "歌者举杯敬辛勤工作的人与出身低微者，也敬善与恶，为“大地之盐”干杯。敬意的对象是支撑世界运转、却很少被歌颂的普通人，杯子举向的是无名的大多数。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他请人为普通士兵祈祷，想想他压弯脊背的劳作，以及守着炉火、耕种土地的妻儿。战争与农耕被放在同一幅劳动者的图景里，劳动者的家人同样被看见。"
      },
      {
        "label_zh": "中间段",
        "meaning_zh": "他坦承在无面目的人群中寻找时，只看见灰、黑、白的旋涡，人们显得不真实、甚至奇怪。这份疏离让颂歌不至于变成廉价的口号，这份诚实使敬意更可信。"
      },
      {
        "label_zh": "后段",
        "meaning_zh": "他又敬数不清的人头与摇摆的千百万人：他们需要领袖，得到的却是赌徒；留在家中的选民只能在腐败政客之间做无望的选择，失望指向制度而非个人。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "副歌反复举杯，敬勤劳者、低微者与衣衫褴褛的人，把人数放大到几十亿。祝福的范围越扩越大，问题却依然没有答案，敬意最终回到每一个人。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，Joan Baez 版）",
      "url": "https://music.apple.com/us/album/the-salt-of-the-earth/712163211?i=712163271",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": ""
    }
  },
  "blessed-are::Three Horses": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "Three Horses",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "一首七分钟的寓言长歌：白马讲过去、红母马代表现在、无舌的黑马预示未来。",
    "interpretation_zh": "这是贝兹自创曲中常被称道的一首，长达七分钟，结构如梦。孩子们给山丘上的白马送苹果与三叶草，白马是逝去岁月的马，向他们讲述往事；正午红母马到来，她映照当下，孩子们感到害怕；夜里黑公马出现，却没有舌头说话——未来无法被讲述，只能被等待。三段分别对应过去、现在与未来，意象层层叠加，解释并不唯一。网上一些“歌曲含义”网站给出的说法互相矛盾且年份有误，本站只按歌词本身的寓言结构介绍，不采信那些附会。",
    "key_line_original": "the horse of ages past",
    "key_line_zh": "那匹属于逝去岁月的马。",
    "listening_note_zh": "听七分钟里编曲如何保持克制，让三匹马依次登场如三个梦境，贝兹的长音是唯一的线索。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blessed_Are...",
      "https://en.debaser.it/joan-baez/blessed-are/review"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·白马",
        "meaning_zh": "孩子们带来苹果与三叶草，听白马讲述过去的故事。白马属于逝去的岁月，温顺可亲，过去因此显得可以被抚摸、被喂养，也容易被美化。"
      },
      {
        "label_zh": "第二节·红母马",
        "meaning_zh": "太阳高照时红母马到来，她映照当下这一刻，孩子们却感到害怕。现在不像回忆那样听话，它炽热、逼人，要求人立刻作出反应，当下总是比回忆更难面对。"
      },
      {
        "label_zh": "第三节·黑马",
        "meaning_zh": "夜里黑公马出现，幸好他没有舌头，无法开口说话。未来保持沉默，既是威胁也是仁慈：它不预告命运，人只能在黑暗中等待它走近，沉默里藏着未知的重量。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "三匹马构成一个循环：听故事的孩子终将长大，面对正午与黑夜。寓言不给答案，只把人的一生压缩成一天里三次相遇，寓言因此留给听者自己完成。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，Joan Baez 版）",
      "url": "https://music.apple.com/us/album/three-horses/712163211?i=712163272",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": ""
    }
  },
  "blessed-are::The Brand New Tennessee Waltz": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "The Brand New Tennessee Waltz",
    "category": "C",
    "songwriters": [
      "Jesse Winchester"
    ],
    "language": "en",
    "theme_zh": "一个离开田纳西的流浪者对新欢说：爱主要是回忆，我走后会乐于爱你。",
    "interpretation_zh": "杰西·温彻斯特1967年为躲避越战征兵移居加拿大蒙特利尔，这首歌据他说是自己写的第一首歌，收录于1970年首张专辑，由罗比·罗伯逊参与制作。标题戏仿老歌《田纳西华尔兹》，写的却是流亡者的乡愁：眼前的姑娘让他想起田纳西的旧人，他匆匆离开故乡，如今也要匆匆离开她。贝兹与温彻斯特同为反战一代，她唱这首华尔兹时轻快里带着告别。温彻斯特直到1977年大赦后才能回美国演出。",
    "key_line_original": "love is mainly just memories",
    "key_line_zh": "爱主要只是回忆。",
    "listening_note_zh": "听三拍子华尔兹如何转得轻盈，小提琴的加入让告别像舞会散场前最后一支舞。",
    "sources": [
      "https://www.allmusic.com/artist/mn0000339905",
      "https://en.wikipedia.org/wiki/Blessed_Are..."
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "他夸眼前的姑娘长得像他认识的一个人，那人想必还在田纳西，而他本也该在那里。他说自己有一种悲伤得不真实的悲伤，乡愁先于爱情开口。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他匆匆离开田纳西，正如现在要离开她；爱主要是回忆，人人都有几段，所以等他走了，反而会乐于爱她。距离成了他唯一能给的忠诚。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "在全新的田纳西华尔兹上，人仿佛在空中起舞，谁会出现无从预料。华尔兹既是舞会，也是流亡者临时拼凑的生活，华丽而不可靠，舞步越轻，告别越重。"
      },
      {
        "label_zh": "后段",
        "meaning_zh": "他说离开时就像当初遇见她：她走下维多利亚式楼梯，他觉得自己像她照片里被困住的人，只能装腔作势地说不在乎。自尊与狼狈并存。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "他请热烈的小提琴为一个田纳西孩子演奏：他又想离开一座城镇，却无处可去，因为无论藏到哪里都会被找到。流浪的终点是无处藏身。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Joan Baez 版）",
      "url": "https://www.shazam.com/track/10102932/the-brand-new-tennessee-waltz",
      "provider": "Shazam",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": ""
    }
  },
  "blessed-are::Last, Lonely and Wretched": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "Last, Lonely and Wretched",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "贝兹写给一个流浪者的歌：他曾是被喂饱、会笑的孩子，如今失去心智、身体与名字，她请求宽恕。",
    "interpretation_zh": "这是贝兹自创曲中最沉痛的一首，几乎只有吉他与歌声。她对着一个疲惫贫穷、无家无亲、在路上走了近三十年的人说话：头发打结、脸手肮脏，深切的悲伤终于崩成疯狂。她追问上帝是死了、转过身去，还是只是休息了；又回想他曾是脸颊红润、吃饱穿暖、哭了就跑向母亲的孩子。结尾不是怜悯的高高在上，而是认罪：请宽恕我们的不仁、遗弃与盲目。这首歌与标题曲互为表里——有福的是这些人，而我们亏欠他们。",
    "key_line_original": "forgive us our unkindness",
    "key_line_zh": "请宽恕我们的不仁慈。",
    "listening_note_zh": "听全碟最稀疏的编排如何让每一句都无处躲藏，副歌的重复像一次次低头。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blessed_Are...",
      "https://en.debaser.it/joan-baez/blessed-are/review"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "他疲惫贫穷、渴望自由，却在这片被上帝遗弃的土地上找不到家与亲人；自出生起在许多路上流浪，成了最后、孤独而悲惨的人之一，流浪成了他唯一的地址。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他头发打结、脸手肮脏，劳作的年头接近三十。日渐深重的悲伤终于崩裂成疯狂，歌者直说他确实是最后、孤独而悲惨的人，岁月在他身上留下了痕迹。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他的眼睛狂野而可怕，同时又像被祝福过。她不禁追问上帝是否已死、转身或只是休息，而他已在第七天走出大门，走向自己的命运，追问里带着愤怒。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "他曾经是孩子：脸颊红润、吃得饱，笑到流泪，累了就跑向母亲。可在某个时刻他被遗弃，一切被夺走——心智、身体与名字，童年与现在形成刺痛的对照。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "她请求宽恕：宽恕我们的不仁、遗弃与盲目，连同所有最后、孤独而悲惨的人。歌的落点不是同情，而是承认共同的责任，认罪比怜悯更接近真相。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，Joan Baez 版）",
      "url": "https://music.apple.com/us/song/last-lonely-and-wretched/712163278",
      "provider": "Apple Music",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": "Apple 单曲页标题与演唱者已核对；页面未在抓取文本中显示歌词全文，请在 Apple Music 内查看。"
    }
  },
  "blessed-are::Lincoln Freed Me Today (The Slave)": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "Lincoln Freed Me Today (The Slave)",
    "category": "D",
    "songwriters": [
      "David Patton"
    ],
    "language": "en",
    "theme_zh": "以年老前奴隶的口吻唱解放的幻灭：林肯今天解放了我，可自由来得太晚、太薄。",
    "interpretation_zh": "专辑曲目表将作者署为 David Patton，个别网站写作 David Paton；后者是苏格兰乐手、Pilot 乐队成员，1971年前后并无此歌的可靠记录，本站按专辑署名 Patton，并标注拼写出入、作者生平待核实，故列为 D 类。歌曲借一位老前奴隶之口，写解放宣言之后的失落：名义上的自由没有带来土地、尊严与安稳晚年，所谓解放更像一句迟到的通知。贝兹在纳什维尔录下这首歌，与《迪克西》一南一北对照——同是内战记忆，一个是南方白人的败亡，一个是被奴役者的幻灭。",
    "key_line_original": "Lincoln freed me today",
    "key_line_zh": "林肯今天解放了我。",
    "listening_note_zh": "听贝兹如何压低叙事的火气，让讽刺藏在平静里，乡村伴奏越稳，话越冷。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blessed_Are...",
      "https://en.debaser.it/joan-baez/blessed-are/review",
      "https://musicalphabet.com/tag/joan-baez/page/2/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "叙述者以被奴役者的身份开口，宣布林肯今天解放了他。喜讯说得平淡，反而显出怀疑：解放若是真的，为何生活没有随之改变，标题句的平淡正是讽刺所在。"
      },
      {
        "label_zh": "中间段",
        "meaning_zh": "他回望被奴役的岁月与解放后的处境，自由停留在口头，贫困与轻视照旧。歌曲的苦味来自落差——法律改了，日子没改，自由的空洞由此显露出来。"
      },
      {
        "label_zh": "后段",
        "meaning_zh": "年老使幻灭更深：一生已被夺走，迟来的自由无法偿还青春与亲人。解放对他而言更像一份无人兑现的承诺，时间本身成了最重的锁链。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "标题句反复出现，像一句自我提醒，也像控诉。听者被迫追问：解放若不能带来尊严与生计，究竟解放了什么，问题留给整个国家回答。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/ca/album/blessed-are-bonus-track-version/712163211",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "blessed-are::Outside the Nashville City Limits": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "Outside the Nashville City Limits",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "贝兹与朋友驱车去纳什维尔郊外农场，农夫带她看溪流与土地，她数次热泪盈眶。",
    "interpretation_zh": "这是贝兹自创的纪实小品：据乐评转述，她与克里斯·克里斯托弗森去拜访农场朋友，农夫起初把她当作“共产党”，听了这首歌后被打动，还寄来溪流的录音致谢（此细节出自二手乐评，本站标注为转述）。歌里是初冬十二月的一天：六十英亩新割的土地、谷仓里八头牛，农夫用最慢的南方腔邀请她看田纳西最美的地方，倒酒、散步、坐在泉边石上，讲他与玛丽·约翰如何找到家。副歌反复说她的眼睛盈满泪水，最后连天空都像要溢出来。",
    "key_line_original": "my eyes they did brim over",
    "key_line_zh": "我的眼睛盈满了泪水。",
    "listening_note_zh": "听马蹄般轻快的乡村节奏如何托起一次散步，副歌的泪意被唱得明亮而非伤感。",
    "sources": [
      "https://somethingelsereviews.com/2017/12/01/joan-baez-gimme-five/",
      "https://en.wikipedia.org/wiki/Blessed_Are..."
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "初冬的一天，她与朋友驱车到纳什维尔市界之外，拜访住在农场的朋友——陌生而温和、不愿伤害任何人的乡下人。她说那天自己庆幸活着。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "农场有六十英亩新割的土地与八头牛，但她记住的是那个寒冷的十二月天里，交谈时自己的眼睛盈满泪水。感动来自人的善意而非风景。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "农夫用她听过最慢的腔调邀请她去看田纳西最美的地方，倒酒后沿着落叶与碎冰散步，小溪在旁流淌。他熟悉每一寸土地，并深爱它，散步成了最隆重的接待。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他让她坐在泉边石上，声音柔和清澈如水声，讲他与玛丽·约翰寻觅许久才找到这个家。她低头想，他们各自漂泊了多少年，安家二字因此格外动人。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "他张开双臂说等大雪覆盖大地、阳光下山丘耀眼、冬末叶子柔嫩地长出。朋友点头附和，她觉得连天空都要溢出来了，自然与人心在此刻相通了。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/ca/album/blessed-are-bonus-track-version/712163211",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "blessed-are::San Francisco Mabel Joy": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "San Francisco Mabel Joy",
    "category": "C",
    "songwriters": [
      "Mickey Newbury"
    ],
    "language": "en",
    "theme_zh": "十五岁的佐治亚农场少年跳上货运火车去洛杉矶，爱上街头的梅布尔·乔，入狱多年后回来，她已离开去找他。",
    "interpretation_zh": "米奇·纽伯里写的这首叙事长歌，The Box Tops 1967年先录，纽伯里自己的版本收在1969年《Looks Like Rain》等专辑中，贝兹1971年翻唱。故事完整如小说：红土农夫之子十五岁离家，在洛杉矶街头遇见生于“羞耻街”的梅布尔·乔，在她怀里长大成人；告别之夜后他去敲门，却撞上一个愤怒的商船水手，被打倒、入联邦监狱，二十一岁在狱中度过。多年后他带伤回到红灯门前，得知她四年前已离开，据说去寻找一个佐治亚农场男孩。两个错过的人互为故乡。",
    "key_line_original": "she's looking for some Georgia farm boy",
    "key_line_zh": "她在寻找一个佐治亚农场男孩。",
    "listening_note_zh": "听贝兹如何以民谣叙事的耐心推进长故事，每次“星期天早晨”的重复都把命运往下压一格。",
    "sources": [
      "https://en.wikipedia.org/wiki/Frisco_Mabel_Joy",
      "https://www.texasescapes.com/Music/Kris-Kristofferson-and-Mickey-Newbury-2.htm",
      "https://en.wikipedia.org/wiki/Blessed_Are..."
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "父亲是诚实的红土佐治亚农夫，母亲短暂一生生孩子、捆干草。少年十五岁心里发痒想流浪，在韦克罗斯跳上货运火车，流落到洛杉矶。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "寒夜对农场少年毫无怜悯，他常常挨饿，直到夏天遇见街头被称为“旧金山的梅布尔·乔”的姑娘。她是贫困之子，生于洛杉矶一条叫羞耻的街。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他在梅布尔·乔怀里悄悄长大，清晨的笑声给了生活意义。分别前夜他睡不着，梦见佐治亚棉花与一个加利福尼亚妻子，爱情与成长在这一段重合。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "星期天早晨他站在她红灯门前，迎面一拳把他打倒在地——门里不是梅布尔，而是一个愤怒的商船水手，嘲笑他脖子红、还太嫩，命运的转折来得毫无预兆。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "他在联邦监狱里满二十一岁，听午夜货运火车声。多年后带伤回到门前，人们说她四年前就走了，据说在寻找一个佐治亚农场男孩，错过成为故事最后的回声。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/ca/album/blessed-are-bonus-track-version/712163211",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "blessed-are::When Time Is Stolen": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "When Time Is Stolen",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "一首关于时间被偷走的短歌：欢笑里含着泪，相聚的时刻未及珍惜便已溜走。",
    "interpretation_zh": "这是贝兹的自创曲，也是《迪克西》单曲的B面，时长不足三分钟，吉他带着西班牙式的重复音型。有乐评形容它是一连串哀叹，写那些主要关乎爱情的时刻在被真正体会之前就已滑走，笑声里掺着泪水。关于这首歌的可靠二手资料很少，网上个别文章甚至写错专辑名，本站因此只按主题与听感介绍，逐段大意作概括性处理，不编造具体情节。放在专辑第二面末尾，它像一次短暂的屏息：前面是农场、梅布尔·乔的故事，后面将进入福音式的祈祷。",
    "key_line_original": "when time is stolen",
    "key_line_zh": "当时间被偷走的时候。",
    "listening_note_zh": "听重复的吉他音型如何像时钟一样推进，短短三分钟里情绪却层层叠加。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blessed_Are...",
      "https://strategicmessaging.substack.com/p/the-big-stack-of-45s-the-night-they"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "歌从时间被偷走的感受写起：相聚的时刻还没来得及珍惜，就已经从指缝溜走。哀叹的不是某一次告别，而是所有来不及的瞬间，失去感从一开始就笼罩全歌。"
      },
      {
        "label_zh": "中间段",
        "meaning_zh": "欢笑与眼泪交织，亲密里始终带着失去的预感。西班牙式的吉他重复音型像秒针，让听者感到时间正在一格一格被拿走，音乐本身也在催促着时间。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "歌曲短促收束，不给安慰。时间被偷走之后剩下的，只有对那些时刻的记忆——而记忆本身也正是被偷走之物的回声，短歌因此余味格外悠长。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/ca/album/blessed-are-bonus-track-version/712163211",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "blessed-are::Heaven Help Us All": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "Heaven Help Us All",
    "category": "C",
    "songwriters": [
      "Ronald Miller"
    ],
    "language": "en",
    "theme_zh": "一首福音式祈祷：为无家的孩子、独行的女孩、挣扎的人与背靠墙的人求上天保佑我们所有人。",
    "interpretation_zh": "作者罗纳德·米勒是摩城词曲作者，史蒂夫·旺德1970年首唱并打入流行榜前十，收录于《Signed, Sealed & Delivered》；贝兹次年翻唱，放在专辑第三面开场。歌词以排比祈祷推进：保佑无家的孩子、独行街头的女孩、炸弹落下时的玫瑰，保佑挣扎的黑人、转身回避的白人、踢打爬行者的人，保佑活不到二十一岁的少年与给他枪的人。结尾回到睡前祷告：让仇恨远离强者，也让强者远离弱者。贝兹的版本少了灵魂乐的爆发，多了民谣式的恳切。",
    "key_line_original": "heaven help us all",
    "key_line_zh": "上天保佑我们所有人。",
    "listening_note_zh": "听副歌的合唱如何把个人祈祷推成集体呼喊，与旺德原版的福音爆发对照更显贝兹的克制。",
    "sources": [
      "https://en.wikipedia.org/wiki/Hits:_Greatest_and_Others",
      "https://en.wikipedia.org/wiki/Blessed_Are..."
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "祈祷先为最脆弱的人：从未有过家的孩子、独自走在街头的女孩，以及炸弹开始落下时的玫瑰。最后落到一句：上天保佑我们所有人，祈祷从最无助者开始。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "接着为挣扎的黑人、转身回避的白人，以及踢打那个只能爬行的人的人祈祷。受害者与加害者被放在同一句祈祷里，宽恕先于审判，祈祷不分阵营。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "“上天保佑我们所有人”反复呼喊，请主听见我们的呼求。排比的名单越长，副歌越像人群共同的呼吸，而非一人的独白，重复让呼求越来越迫切。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "为活不到二十一岁的少年、给那少年枪的人、背靠着墙无路可退的人祈祷。暴力被写成一条链，祈祷同时指向链的两端，名单里没有人被排除在外。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "睡前祷告收束全歌：在动荡的世界里，求主让仇恨远离强者，也让强者远离弱小者。保佑所有人，最终是为了彼此不再伤害，这也是全歌最后的愿望。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/ca/album/blessed-are-bonus-track-version/712163211",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "blessed-are::Angeline": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "Angeline",
    "category": "C",
    "songwriters": [
      "Mickey Newbury"
    ],
    "language": "en",
    "theme_zh": "冬末清晨的离别：预报说无雨，天却灰着；叙述者对枕边人谎称春天来了，心里知道冬天还在寻找安杰琳。",
    "interpretation_zh": "米奇·纽伯里1969年专辑《Looks Like Rain》以《Write a Song a Song / Angeline》开场，贝兹在本碟单独唱后半首。她唱的不是热恋，而是清晨醒来时的心碎：心痛与悲伤长出翅膀飞进脑海，她伸了伸手臂又睡去，叙述者却在晨光里无声落泪。最动人的是那个善意的谎言——明知窗外仍是冬天，却对她说“看，春天来了”。纽伯里把季节写成情绪的天气预报，贝兹清亮的嗓音让灰天与花朵同时存在，温柔里带着无力。",
    "key_line_original": "winter looked for Angeline",
    "key_line_zh": "冬天在寻找安杰琳。",
    "listening_note_zh": "听贝兹如何把纽伯里的呢喃式旋律唱得开阔，尤其结尾重复预报一句时，情绪如何收住不放。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blessed_Are...",
      "https://pennyblackmusic.co.uk/Home/Details?id=24917",
      "https://secondhandsongs.com/artist/4234/all"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "昨天的报纸预报今天无雨，但旧新闻已经过时，天空一片灰。冬天正在分娩，很快会生出春天，把花撒满草地，献给安杰琳。希望先以季节的比喻出现。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "心痛、忧伤与无尽的悲哀长出翅膀，乘着她的记忆飞进叙述者脑海。她伸了伸手臂便又睡去，清晨站在旁边，看着他无声哭泣。亲密与孤独在同一张床上并存。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他脚一落地她就睁开眼，冷硬的地板随脚步吱呀作响。走到门口，他回头温柔地说：亲爱的，看，春天来了——尽管他知道窗外冬天仍在寻找她。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "歌词回到开头的天气预报：昨天的报纸说今天无雨。循环的结构说明悲伤并未被春天治愈，谎言只是他能给她的、暂时的庇护。天气预报的意象首尾呼应，春天始终只是口头上的安慰。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/ca/album/blessed-are-bonus-track-version/712163211",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "blessed-are::Help Me Make It Through the Night": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "Help Me Make It Through the Night",
    "category": "C",
    "songwriters": [
      "Kris Kristofferson"
    ],
    "language": "en",
    "theme_zh": "一个孤独的人不谈对错、不问明天，只求有人陪自己熬过今夜。",
    "interpretation_zh": "克里斯·克里斯托弗森1970年发表此歌，灵感来自《时尚先生》对弗兰克·辛纳特拉的采访——什么能帮人熬过夜晚。萨米·史密斯同年的版本大红，把直白的欲望唱进乡村音乐主流；贝兹紧随其后翻唱。歌里没有承诺，只有诚实：昨天已死、明天看不见，今夜需要一个朋友。贝兹唱得克制而坦然，不把请求唱成哀求，反而像成年人在承认脆弱。放在丈夫入狱时期的专辑里，这份“只求今夜”更显真实。",
    "key_line_original": "help me make it through the night",
    "key_line_zh": "帮我熬过今夜。",
    "listening_note_zh": "留意贝兹唱“今夜我需要一个朋友”时的平静——没有颤音的煽情，只有把脆弱说出口的勇气。",
    "sources": [
      "https://en.wikipedia.org/wiki/Help_Me_Make_It_Through_the_Night",
      "https://americansongwriter.com/on-this-day-in-1971-a-kris-kristofferson-penned-hit-inspired-by-frank-sinatra-topped-the-country-charts-and-was-later-covered-by-tammy-wynette-and-loretta-lynn/",
      "https://en.wikipedia.org/wiki/Blessed_Are..."
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "叙述者请对方取下发带、让长发松散落下，来到身边躺到天明；他索取的只是时间，请对方帮他熬过今夜。亲密被说得直接而卑微。请求里没有浪漫的修饰，只有最基本的陪伴。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他不在乎谁对谁错，也不试图理解一切，让魔鬼带走明天吧——今夜他需要一个朋友。道德判断被暂时搁置，陪伴成了唯一的请求。这正是歌名所指的、熬过夜晚的方式。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "昨天已经死去、明天看不见，独自一人太难过，于是请求再次响起：帮我熬过今夜。歌曲不许诺黎明之后，只守住这一夜。副歌的重复让请求显得愈发迫切而真诚。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，Joan Baez 版）",
      "url": "https://music.apple.com/us/album/help-me-make-it-through-the-night/712163211?i=712163286",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "已打开验证，页面为本专辑单曲页。"
    }
  },
  "blessed-are::Let It Be": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "Let It Be",
    "category": "C",
    "songwriters": [
      "John Lennon",
      "Paul McCartney"
    ],
    "language": "en",
    "theme_zh": "在困境与黑暗中，“玛丽妈妈”带来智慧的话：顺其自然，答案终会出现，悲伤终会消散。",
    "interpretation_zh": "这是保罗·麦卡特尼写的歌，署名列侬—麦卡特尼，1970年3月作为披头士单曲发行。麦卡特尼说灵感来自梦见早逝的母亲玛丽，她在梦中安慰他一切都会好；“Mother Mary”也因此常被听成圣母，他本人则说听众可自行理解。贝兹在披头士解散次年翻唱，把钢琴圣歌带进纳什维尔编曲。她的版本少了摇滚乐队的告别感，更像一位民谣歌手对动荡年代的安慰：不是解决问题，而是先学会放手。",
    "key_line_original": "there will be an answer, let it be",
    "key_line_zh": "终会有答案，顺其自然吧。",
    "listening_note_zh": "听贝兹在副歌重复中如何层层叠加和声，把一句安慰唱成近乎合唱的祈祷。",
    "sources": [
      "https://en.wikipedia.org/wiki/Let_It_Be_(song)",
      "https://www.shazam.com/song/712163287/let-it-be",
      "https://en.wikipedia.org/wiki/Blessed_Are..."
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "当叙述者身处困境，玛丽妈妈来到他面前，说出智慧的话：顺其自然。黑暗时刻她站在他面前，重复同样的安慰。安慰的来源既像母亲，也像信仰中的圣母。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "“顺其自然”被反复低语，像一句咒语也像一声叹息。重复本身就是疗愈：不解释、不争辩，只是放下。听众在重复中被带入冥想般的平静。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "世上所有心碎的人若能达成一致，终会有答案；即使彼此分离，仍有机会相见。安慰从个人扩展到所有人。希望因此不只是个人的，也是集体的。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "夜再阴云密布，仍有一道光照着他、照到明天；他被音乐声唤醒，玛丽妈妈为他歌唱，不再有悲伤。结尾的重复把希望唱成了确信。光与音乐成为走出黑暗的两个意象。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Joan Baez 版）",
      "url": "https://www.shazam.com/song/712163287/let-it-be",
      "provider": "Shazam",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "已打开验证，含完整歌词与作者署名。"
    }
  },
  "blessed-are::Put Your Hand in the Hand": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "Put Your Hand in the Hand",
    "category": "C",
    "songwriters": [
      "Gene MacLellan"
    ],
    "language": "en",
    "theme_zh": "一首福音流行歌：把手放进那位平息风浪的加利利人的手中，先看清自己，才能 以不同的眼光 看待他人。",
    "interpretation_zh": "加拿大词曲作者吉恩·麦克莱伦写下这首歌，安妮·默里1970年首录，加拿大乐队 Ocean 1971年的版本打到美国榜第2位，是“耶稣摇滚”热潮的代表作。歌词把信仰写得很日常：读圣经时发抖、想起耶稣洁净圣殿、妈妈教祈祷、爸爸养家糊口。贝兹身为贵格会背景的和平主义者，唱它并不违和——她看重的或许正是副歌那句：先审视自己，才能换一种眼光看别人。这与她一贯的非暴力伦理相通。",
    "key_line_original": "put your hand in the hand",
    "key_line_zh": "把你的手放进他的手中。",
    "listening_note_zh": "听合唱如何像教堂会众一样托起副歌，贝兹的领唱始终清亮、不抢戏。",
    "sources": [
      "https://en.wikipedia.org/wiki/Put_Your_Hand_in_the_Hand",
      "https://en.wikipedia.org/wiki/Blessed_Are..."
    ],
    "verse_sections": [
      {
        "label_zh": "副歌",
        "meaning_zh": "把手放进那位平息水面、安抚海洋的人手中；先看清自己，才能以不同的眼光看待他人——把手放进加利利人的手中。信仰先从自我审视开始。"
      },
      {
        "label_zh": "第一节",
        "meaning_zh": "每次读圣书他都想发抖，尤其读到木匠洁净圣殿一段：买卖的人与自称的他并无不同，想到自己不是应成为的人，他感到羞愧。信仰在这里首先意味着自我反省，而非评判他人。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "妈妈在他七岁前就教他祈祷，跪下时离天堂最近；爸爸一生养着两个孩子和妻子，告诉他该做的事就得做，这番话足以支撑他走下去。父母的教诲成为他信仰的实际根基。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "副歌再次响起并邀请所有人同行。个人的羞愧与家庭的教诲，最终汇成集体的邀请：一起把手放进那只手中。合唱的加入让邀请显得温暖而有力。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，Anne Murray 现场版）",
      "url": "https://music.apple.com/sg/song/put-your-hand-in-the-hand-live/1440879352",
      "provider": "Apple Music",
      "version": "Anne Murray 版（首录者，现场版）",
      "language": "en",
      "notes": "未找到贝兹版单曲歌词页；安妮·默里为首录者，此页歌词与贝兹版大体相同，段落顺序可能略有出入。"
    }
  },
  "blessed-are::Gabriel and Me": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "Gabriel and Me",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "贝兹与儿子加布里埃尔共享一个秘密：一匹只有母子俩看得见、听得见的灰色骏马，衔着金钥匙在黎明与海边出现。",
    "interpretation_zh": "这是贝兹写给儿子加布里埃尔的歌，孩子1969年底出生，父亲大卫·哈里斯当时在狱中。歌里有一匹安静的灰马：银鼻子、白鬃毛、眼睛黑得像星夜，嘴里衔着金钥匙，只有加布里埃尔和她看得见。母子想骑上它飞走，马却不听——因为它知道，总有一天他们会“忘记醒来”，那时它会轻轻蹭他们，带他们骑向大海。儿歌般的意象里藏着对死亡的温柔想象：陪伴孩子的，是一个只属于母子的神话。母爱与生死在此交汇。",
    "key_line_original": "nobody sees him but Gabriel and me",
    "key_line_zh": "除了加布里埃尔和我，没人看得见他。",
    "listening_note_zh": "听旋律如何像摇篮曲一样起伏，贝兹唱“加布里埃尔和我”时语气像在对孩子耳语。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blessed_Are...",
      "https://www.romper.com/pregnancy/baby-names-inspired-by-songs"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "安静的灰马戴着黎明的缰绳，没人知道它来自哪座山；它嘴里衔着金钥匙，除了加布里埃尔和叙述者，没人看得见它。秘密世界就此建立。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "它的鼻子是银的、鬃毛是白的，眼睛黑得像星夜；它轻轻把蹄子溅进海里，声音轻得只有母子俩听得见。马的形象既真实又梦幻。孩子眼中的世界因此被认真对待。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "它在清晨空气静止时来，与太阳赛跑；母子推开窗、隔着树呼唤它，说多想和它一起飞。孩子的愿望被母亲认真地唱了出来。清晨的呼唤充满童真与期待。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "它的背没有翅膀，却容得下两个人，他们想从树上跃上马背穿行而去；但它比他们想的更明智，始终不听他们的请求。马的拒绝暗示有些旅程还不到时候。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "它知道总有一天他们会忘记醒来，叫它命运也好、宿命也好；那时它会轻轻蹭他们，带他们在清晨骑马，衔着金钥匙，永远向海而去。死亡被写成一次温柔的骑行，而非恐惧。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music，Joan Baez 单曲页）",
      "url": "https://music.apple.com/us/song/gabriel-and-me/712163290",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "已打开验证为本曲单曲页；歌词请在页面/App 内查看。"
    }
  },
  "blessed-are::Milanese Waltz / Marie Flore": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "Milanese Waltz / Marie Flore",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "贝兹用英文唱她在法国南方阿尔勒遇到的一位十岁女孩玛丽·弗洛尔：短暂相遇、一见如故，成了她梦里巴黎的雨与南法的阳光。",
    "interpretation_zh": "重要更正：这不是一首法语歌。专辑署名即贝兹一人，歌词用英文写成——玛丽·弗洛尔是她在法国南方遇到的十岁女孩，不会说英语，却坐在车里为她指路去阿尔勒；晚餐时她像女王一样坐在十七世纪风格的房间里，笑贝兹的法语，却总懂她的意思；演出那晚她站在古竞技场废墟的阴影里，散场时牵着贝兹的手带她穿过人群。标题前半“米兰华尔兹”应为器乐引子部分，演唱部分即《Marie Flore》。贝兹把巡演中一次萍水相逢写成对童年智慧的礼赞。",
    "key_line_original": "I will always remember your eyes",
    "key_line_zh": "我将永远记得你的眼睛。",
    "listening_note_zh": "留意华尔兹的器乐段落如何缓缓转入歌唱，三拍子的摇曳像记忆本身的律动。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blessed_Are...",
      "https://en.debaser.it/joan-baez/blessed-are/review"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "玛丽·弗洛尔是贝兹在法国南方遇到的十岁小女孩，她从人群中走出、捧着花，一见面便成了朋友。她不会说英语，却坐在车里为贝兹指点去阿尔勒的路。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "那晚在古老旅馆用餐，她来到桌边，房间里十七世纪的陈设与她相得益彰；她什么都不吃，像女王一样坐着，笑贝兹的法语，却似乎总懂她的意思。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "她来听贝兹为阿尔勒人歌唱，站在残破竞技场的阴影里，身影始终不远；散场拥挤时，贝兹发现她正牵着自己的手，领她穿过长辈安排的夜晚。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "贝兹说会永远记得她的眼睛、微笑与优雅，她笑声里的金色照亮了她的面容；有些孩子的脸比时间更明智，玛丽正是其中之一。赞美里没有居高临下，只有平等的敬意。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "种种迹象说她们还会再见，或许计划、或许偶然；若不能，当贝兹梦见巴黎的雨或法国南方的阳光时，玛丽仍会在那里。萍水相逢因此成为长久的记忆。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/ca/album/blessed-are-bonus-track-version/712163211",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "blessed-are::The Hitchhikers' Song": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "The Hitchhikers' Song",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "雾漫一号公路，千百个搭便车的年轻人伸出拇指；贝兹称他们为自己的孩子、姐妹与亲人，为“没有明天的时代”写一首歌。",
    "interpretation_zh": "这是贝兹写给六十年代末搭便车青年的歌。她把自己放在诗人与姐姐的位置：雾像幕布落下，千百个身影伸出拇指，她说你们是我的孩子、我是你们的诗人；头发像摩西的燃烧荆棘的女孩是她的孪生姐妹。她自知给不出“简单的方向”——写成清单他们也看不见，而且她的笔太“正义”了。最后她只能祝福：走向垂死王国的边缘吧，公路没有尽头，天空、悬崖与大海还在，她愿吹响天使的号角。这是对反文化一代既亲近又自省的告白。",
    "key_line_original": "you are my children, my sweet children",
    "key_line_zh": "你们是我的孩子，我亲爱的孩子们。",
    "listening_note_zh": "听贝兹唱到“我的笔太正义了”时的自嘲语气，那是全歌最诚实的一刻。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blessed_Are..."
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "雾涌上一号公路，像给白天拉上幕布，千百个身影伸出拇指。贝兹看见他们说：你们是我的孩子、我亲爱的孩子，我是你们的诗人。公路雾景是六十年代青年文化的真实写照。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "她对身边的女孩说：你的头发像摩西的燃烧荆棘，你是我的孪生姐妹；在你火焰般的妆容背后要知道，我是你的姐姐、你的血亲。血亲的说法拉近了歌手与青年的距离。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "她要用相配的乐句写这支曲子来证明：你们是没有明天的时代里的孤儿，用行走向悲伤宣战；父辈留给你们一垄地，你们会把它锄完。行走本身成了他们反抗悲伤的方式。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "若她能写出简单的方向清单，你们也读不了、看不见，因为雾太浓；况且她的笔太过正义，她自己知道。说教被自觉地收回。这种自省使歌曲免于说教。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "她祝福他们走向垂死王国的边缘，转弯处还有一个夏天；公路没有尽头，天空、风中的悬崖与大海还在，她愿拿起天使的羊角号吹响。祝福取代了指引，成为她能给的全部。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/ca/album/blessed-are-bonus-track-version/712163211",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "blessed-are::The 33rd of August": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "The 33rd of August",
    "category": "C",
    "songwriters": [
      "Mickey Newbury"
    ],
    "language": "en",
    "theme_zh": "一个不存在的日期“八月三十三日”：叙述者在车站求救赎而不得，盲歌手却看得见他不懂的东西；他终于“着陆”，向星期六而去。",
    "interpretation_zh": "米奇·纽伯里1969年专辑《Looks Like Rain》中的名曲，原与下一首连唱，贝兹单独取了这一首。“八月三十三日”是不存在的日期，正如“离星期天八天”——时间本身错了位。叙述者手攥一枚硬币站在车站，乐队已散，盲歌手却能看见他看不懂的；他曾在黑暗中跌倒、脑中千声尖叫、因流浪被捕、牢房外像要下雨；如今他把危险的感情锁起来，用微笑藏起暴戾。贝兹唱它，像在唱所有被时代弄得神志恍惚的人如何勉强落地。",
    "key_line_original": "it's the thirty-third of August",
    "key_line_zh": "这是八月三十三日。",
    "listening_note_zh": "听副歌里日期的重复如何制造眩晕感，与主歌叙事的清醒形成对照。",
    "sources": [
      "https://www.chimesfreedom.com/tag/mickey-newbury/",
      "https://www.uncut.co.uk/reviews/mickey-newbury-looks-like-rain-150400/",
      "https://en.wikipedia.org/wiki/Blessed_Are..."
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "今天没有救赎，乐队收拾东西走了，叙述者手攥一枚硬币站在车站的人群里；盲歌手在那里唱歌，他看得见叙述者不懂的东西。盲歌手与明眼人的对照是全歌的诗眼。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "这是八月三十三日，他终于着陆了；离星期天还有八天，他向着星期六而去。不存在的日期与错位的星期，写尽了神志的漂移。“着陆”一词暗示他此前一直漂浮在半空。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他曾在黑暗中踉跄、跌倒在地，脑中有千个声音尖叫；醒来时在警车里，因流浪被捕，牢房外分明像要下雨。牢房意象与专辑的时代背景彼此呼应。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "如今他把危险的感情锁上链条，用微笑藏起暴戾的本性；尽管恶魔曾在发热的脑中舞蹈歌唱，他说：我神圣的念头并非全被玷污。最后一句为全歌留下一线希望。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/ca/album/blessed-are-bonus-track-version/712163211",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "blessed-are::Fifteen Months": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "Fifteen Months",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "丈夫入狱十五个月、第二个冬天将至：猫在秋阳里睡，咖啡凉了，贝兹向牢房里的他问好，也承认自己快撑不住了。",
    "interpretation_zh": "大卫·哈里斯因拒绝征兵1969年7月入狱，实际服刑二十个月，1971年3月获释。这首歌写于他入狱约十五个月时，是贝兹等待岁月的实录：猫在秋日阳光里睡、他的狗追着鹿跑、咖啡杯凉了、清晨显得格外苍老。朋友们很好，送木柴、修屋顶，她无可抱怨，却仍忍不住诅咒自己的命运。副歌只是反复向牢房里的他问好、祝他安好。结尾她向时间讨一周假期：头晕、背痛、孩子哭着找她，她想独自去海边走走。没有口号，只有疲惫的真实。",
    "key_line_original": "fifteen months of time my man's been gone",
    "key_line_zh": "我的男人已经离开十五个月了。",
    "listening_note_zh": "听副歌问候的重复如何像探监时隔着玻璃的对话，简单得令人心酸。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blessed_Are...",
      "https://en.wikipedia.org/wiki/David_Harris_(protestor)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "猫在秋日的阳光里睡，他的狗惊起一头鹿追了出去；咖啡杯凉了，清晨显得格外苍老。她的男人已离开十五个月，第二个冬天就要来了。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "她向他问好：你好吗，愿你安好，在你睡的牢房里。问候跨不过墙壁，却是她能送到的全部。副歌的简短与等待的漫长形成对照，问候越简单，越显得无力又珍贵。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "朋友们对她很好，她无可抱怨，他们送来木柴、修好屋顶；命运本可以更糟，但有时她仍忍不住诅咒自己的命运。感恩与怨气并存。她的不抱怨反而更显疲惫。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "她向时间讨一周以上的假期：头晕目眩、背脊酸痛，孩子哭着找她，她想独自去海边走走。等待的代价在此说尽。独自看海是她仅有的喘息愿望。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/ca/album/blessed-are-bonus-track-version/712163211",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "blessed-are::Maria Dolores": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "Maria Dolores",
    "category": "C",
    "songwriters": [
      "Fernando García Morcillo",
      "Jacobo Morcillo"
    ],
    "language": "es",
    "theme_zh": "一首西班牙波莱罗情歌：上帝把天堂的优雅给了玛丽亚·多洛雷斯，她眼中有阳光、发中有夜色，歌者愿为她唱一支波莱罗而非一句恭维。",
    "interpretation_zh": "《María Dolores》是1946年的西班牙波莱罗，由作曲家费尔南多·加西亚·莫尔西略与词作者哈科沃·莫尔西略（两人同姓却无亲属关系）创作，豪尔赫·塞普尔韦达唱红，后被格洛丽亚·拉索、玛丽亚·多洛雷斯·普拉德拉等许多人翻唱。贝兹早在1963年现场专辑就唱过它，本碟作为附赠小唱片收录，用西班牙语演唱。歌词是典型的西班牙式赞美：她走动比海浪更美、花儿嫉妒她、她身上带着西班牙空气的精髓。贝兹的墨西哥血统与西班牙语功底，让这首歌在她口中毫不违和。",
    "key_line_original": "te canto un bolero",
    "key_line_zh": "我为你唱一支波莱罗。",
    "listening_note_zh": "听贝兹西班牙语的咬字与颤音，以及“olé”段落里纳什维尔乐队如何托起波莱罗节奏。",
    "sources": [
      "https://desdemitorrecobalto.blogspot.com/2011/02/canciones-por-nuestras-vidas-al-compas.html",
      "https://es.wikipedia.org/wiki/Fernando_García_Morcillo",
      "https://en.wikipedia.org/wiki/Blessed_Are..."
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "上帝把天堂的优雅给了玛丽亚·多洛雷斯，她眼中没有目光、只有阳光；歌者请她让自己歌唱，为心爱的黑发姑娘唱一支颂扬她西班牙风姿的波莱罗。"
      },
      {
        "label_zh": "副歌一",
        "meaning_zh": "哦嘞，她走动得比海浪更美，带着天堂的优雅、发中有夜色，是西班牙女子。赞美从容貌扩展到整个民族气质。“olé”的呼喊把赞美推向高潮。"
      },
      {
        "label_zh": "副歌二",
        "meaning_zh": "她的眼睛如此迷人，近看时歌者被她的魔力俘获，成了她的囚徒。情歌的套路在此坦然呈现：爱即自愿被俘。囚徒的比喻与专辑中真实的牢狱形成有趣对照。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "花儿嫉妒她，因为她骨子里带着西班牙空气的精髓；歌者因她美丽可爱而爱她，与其说一句恭维，不如为她唱一支波莱罗。以歌代恭维，正是波莱罗的浪漫逻辑。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整西班牙语歌词（Shazam，Edmundo Ros 版）",
      "url": "https://www.shazam.com/es-es/song/338527799/marc3ada-dolores-bolero-vocal-edmundo-ros",
      "provider": "Shazam",
      "version": "Edmundo Ros 西班牙语版",
      "language": "es",
      "notes": "未找到贝兹版单曲歌词页；此为西班牙语原文版，页面含 LETRAS（歌词）页签，歌词与贝兹版大体相同。"
    }
  },
  "blessed-are::Plane Wreck at Los Gatos (Deportee)": {
    "album": "Blessed Are...",
    "album_year": 1971,
    "title": "Plane Wreck at Los Gatos (Deportee)",
    "category": "B",
    "songwriters": [
      "Woody Guthrie",
      "Martin Hoffman"
    ],
    "language": "en",
    "theme_zh": "1948年一架载着28名墨西哥农场工人的飞机坠毁，报道只称他们为“被遣返者”；伍迪·格思里写诗为他们找回名字。",
    "interpretation_zh": "1948年1月，一架载有28名墨西哥移民工人与4名机组人员的飞机在加州洛斯加托斯峡谷坠毁。新闻报道只提机组姓名，工人们被统称为“deportees（被遣返者）”。伍迪·格思里愤而写下诗作，十年后教师马丁·霍夫曼为之谱曲，皮特·西格率先传唱。贝兹把这首歌与《Maria Dolores》做成附赠小唱片，献给全世界的农民，并写道“愿他们早日不再是受害者”。她唱得像挽歌也像控诉：果园丰收靠的是这些人，他们死后却连名字都没有。",
    "key_line_original": "all they will call you will be deportees",
    "key_line_zh": "他们只会叫你们“被遣返者”。",
    "listening_note_zh": "听贝兹唱副歌告别名单时的克制——名字一个个念出，正是对无名者的回应。",
    "sources": [
      "https://www.patheos.com/blogs/anxiousbench/2025/04/joan-baezs-deportee-a-history-of-the-song/",
      "https://en.wikipedia.org/wiki/Blessed_Are..."
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "庄稼收完了，桃子在腐烂，橙子堆在杂酚油坑里；他们被飞机送回墨西哥边境，付光所有钱再涉水回来。丰收与驱逐在同一幅画面里。驱逐的循环让工人永远无法安顿。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "再见，我的胡安，再见，罗萨莉塔，再见，我的朋友们；坐上大飞机时你们将没有名字，他们只会叫你们“被遣返者”。念出名字，是对无名报道的直接反驳。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "祖父曾涉过那条河，一生挣的钱都被夺走；兄弟姐妹在果树间劳作，乘着卡车直到倒下死去。移民的苦难是几代人的。家族史说明移民不是一时的选择。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "有些人是非法入境，有些人不受欢迎，合同到期就得走；离边境六百英里，他们像追捕逃犯、小偷一样追赶我们。追捕的描写揭示了制度的残酷。"
      },
      {
        "label_zh": "第四节与结尾",
        "meaning_zh": "他们在山丘、沙漠、山谷与平原中死去，河两岸一模一样；飞机在洛斯加托斯峡谷起火，广播却只说散落如枯叶的朋友们是“被遣返者”，歌者质问这难道是种出好果园的方式。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Joan Baez 现场三重唱版）",
      "url": "https://www.shazam.com/song/1440945321/deportee-plane-wreck-at-los-gatos-live",
      "provider": "Shazam",
      "version": "Joan Baez 与 Emmylou Harris、Jackson Browne 现场版",
      "language": "en",
      "notes": "未找到1971年录音室版单曲歌词页；此现场版歌词与录音室版大体相同，含少量口头介绍。"
    }
  },
  "come-from-the-shadows::Prison Trilogy (Billy Rose)": {
    "album": "Come from the Shadows",
    "album_year": 1972,
    "title": "Prison Trilogy (Billy Rose)",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "三名囚犯的故事：比利·罗斯、卢纳与老“千瓦”，共同指向一句号召——把监狱夷为平地。",
    "interpretation_zh": "这是贝兹自创曲中最有力的一首，素材来自丈夫大卫·哈里斯因拒服兵役入狱期间听到的囚犯故事。她不用控诉的口号开场，而是像乡村叙事歌那样一个个讲人：为一杯牛奶与狱警冲突的年轻人、带着妻儿越境的墨西哥移民、坐了三十五年牢的老囚。每段结尾的“安葬他吧”像葬礼的唱和，最后才汇成“把监狱夷为平地”。个人的死因此不再是新闻数字，而是制度的罪证；放在专辑开篇，它定下了全碟的基调。这也是它历久弥新的原因：旋律温柔，态度却毫不含糊，私人经验与公共关怀在此合而为一。",
    "key_line_original": "we're gonna raze the prisons to the ground",
    "key_line_zh": "我们要把监狱夷为平地。",
    "listening_note_zh": "听每段故事如何以近乎平静的叙述推进，直到副歌的人声与乐队一起抬高，像葬礼队伍转成游行队伍。",
    "sources": [
      "https://thebottomline.as.ucsb.edu/2016/11/serving-up-social-awareness-and-songs-with-joan-baez/",
      "http://en.wikipedia.org/wiki/Come_from_the_Shadows"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·比利·罗斯",
        "meaning_zh": "比利因醉酒开别人的车被捕，在亚利桑那州监狱为讨一杯牛奶与警官冲突，遭到严厉惩罚；黎明时他自缢身亡，只留下不要再惹我、带我回家的遗言。"
      },
      {
        "label_zh": "第二段·卢纳",
        "meaning_zh": "卢纳带着妻子和婴儿越过边境想谋生，却被法律称作外国人，关进得克萨斯州监狱，妻儿无人照料；他靠针管缓解痛苦，最终死在狱中，无人惊动。"
      },
      {
        "label_zh": "第三段·“千瓦”",
        "meaning_zh": "六十五岁的老囚“千瓦”坐了三十五年牢，眼看就要获释，却被告知还要再服十年；他在烈日下跑出几十步便倒地，自由的希望当场熄灭。这一段把人物写得具体，听者无法把他当成抽象的数字。"
      },
      {
        "label_zh": "副歌与结尾",
        "meaning_zh": "每段之后都唱着“帮我们安葬他吧”，最后汇成号召：把监狱夷为平地。哀悼由此变成行动，三个人的死被归因于同一套制度。细节越日常，制度的残酷就越显得无可辩驳。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Joan Baez 版）",
      "url": "https://www.shazam.com/track/5443242/prison-trilogy-billy-rose?referrer=share",
      "provider": "Shazam",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": ""
    }
  },
  "come-from-the-shadows::Rainbow Road": {
    "album": "Come from the Shadows",
    "album_year": 1972,
    "title": "Rainbow Road",
    "category": "C",
    "songwriters": [
      "Donnie Fritts",
      "Dan Penn"
    ],
    "language": "en",
    "theme_zh": "一个穷歌手梦见彩虹之路，刚被命运扶起，又因一夜冲突入狱，梦在铁链中老去却未熄灭。",
    "interpretation_zh": "这首歌由唐尼·弗里茨与丹·彭在阿拉巴马州马斯尔肖尔斯的 FAME 录音室时期写成，原是为亚瑟·亚历山大而作，珀西·斯莱奇等人都唱过。阿拉巴马百科全书指出，它写的是摆脱贫困、向上流动的许诺与南方种族偏见和暴力现实之间的残酷碰撞；故事虽是虚构，亚历山大的演唱却让许多听众以为是他本人的人生。贝兹以女声唱这个男人的自述，不模仿灵魂乐唱腔，反而让“彩虹之路”更像人人共享的梦，也与开篇的监狱主题暗暗相连。",
    "key_line_original": "I had a dream about rainbow road",
    "key_line_zh": "我曾梦见一条彩虹之路。",
    "listening_note_zh": "听纳什维尔乐队的钢吉他如何把灵魂乐歌曲带进乡村编曲，贝兹的克制与原版的爆发形成对照。",
    "sources": [
      "https://encyclopediaofalabama.org/article/donnie-fritts/",
      "https://musictrail.una.edu/?page_id=2552",
      "http://en.wikipedia.org/wiki/Come_from_the_Shadows"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "叙述者生来贫穷，双手一生劳作，但他扛着重担唱歌，因为心里有一个关于彩虹之路的梦。贫穷没有夺走他对更好生活的想象。歌声在此保持克制，反而让事实本身更有重量。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "机会终于来临：有人听见他唱老歌，给他体面的衣服、替他还债，送他走上彩虹之路。成功来得突然，像梦开始兑现。这一笔是全歌情感的转折，值得反复聆听体会。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "一夜有人持刀相逼，他被迫杀人；朋友瞬间散尽，法官用一纸判决换走了他的歌声。命运的转折快得像坠落。贝兹的叙述不煽情，却让听者自己得出结论。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "他戴着铁链度日，要先报号码才有人叫他的名字；梦和人一起老去，但他们仍唱着彩虹之路，希望没有被监狱磨灭。意象简单而准确，是民谣写作最见功力之处。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Donnie Fritts 作者版）",
      "url": "https://www.shazam.com/song/608754026/rainbow-road",
      "provider": "Shazam",
      "version": "Donnie Fritts 版（作者版）",
      "language": "en",
      "notes": "未找到贝兹版单曲歌词页；此为作者本人版本，歌词与贝兹版大体相同。"
    }
  },
  "come-from-the-shadows::Love Song to a Stranger": {
    "album": "Come from the Shadows",
    "album_year": 1972,
    "title": "Love Song to a Stranger",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "与陌生人共度一夜之后：不要永恒的誓言，只要两个陌生人彼此拯救的片刻真实。",
    "interpretation_zh": "这是贝兹最动人的自创情歌之一，也是本专辑的单曲。歌里没有名字、没有来历：双人床、镜前的玫瑰、酒店的清晨。她坦承对方的历史与面孔无关，他主要是一个谜；而她能给的只有自己的眼睛。最动人的是她的拒绝——不要听永恒之爱与悲伤的梦，只讲热情的陌生人如何彼此拯救。在婚姻走向破裂的年代，这首歌把亲密从占有中解放出来：短暂不等于虚假，一夜也可以是完整的相遇。这也是它历久弥新的原因：旋律温柔，态度却毫不含糊，私人经验与公共关怀在此合而为一。",
    "key_line_original": "passionate strangers who rescue each other",
    "key_line_zh": "热情的陌生人彼此拯救。",
    "listening_note_zh": "听弦乐如何像小提琴填满房间一样铺在歌声后面，贝兹在“永恒”一段的语气由柔转决绝。",
    "sources": [
      "https://www.onamrecords.com/artists/joan-baez",
      "http://en.wikipedia.org/wiki/Come_from_the_Shadows"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "她问：多久没有与陌生人共度整夜、被温暖的手臂环抱？多久没有凝视一双深色的眼睛，让灵魂沉到它渴望去的地方？久违的亲密被写成疑问。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "她说对方的历史与面孔无关，他主要是一个谜，房间里仿佛有小提琴填满空白；他站在镜前挑一朵玫瑰，又回到她身边，玫瑰落在枕上。这一段与前后呼应，构成完整的叙事弧线。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "时光难得地缓慢流逝，像田野上的微风；他的温柔降临，她心怀感激地顺从。清晨醒来时，她只希望他还在身边。听者在此被要求停下来，想一想这句话的分量。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "她拒绝永恒之爱的誓言，只想听陌生人彼此拯救的故事；若爱意味着不求回报的永远，她愿再用一生来学习。他给了她许多，她只给了眼睛。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Joan Baez 版）",
      "url": "https://www.shazam.com/song/1444154317/love-song-to-a-stranger",
      "provider": "Shazam",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": ""
    }
  },
  "come-from-the-shadows::Myths": {
    "album": "Come from the Shadows",
    "album_year": 1972,
    "title": "Myths",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "一个神话刚刚破碎、散落四方：婚姻的理想退场之后，剩下孩子、谈话与重新认识彼此的可能。",
    "interpretation_zh": "《Myths》（神话）是贝兹写婚姻破裂的歌，对象是丈夫大卫·哈里斯——他因拒服兵役入狱，两人在分离中渐行渐远，1973年离婚。她没有控诉，只说一个神话破碎了，回到它来的故事书里；旁观者的心也许会疼，会想找个正当的地方安放责备。她把最重要的事留给孩子：宝宝笑得很多。乐评人克里斯高曾嘲笑她“散落四方”的书面语，但正是这种克制让歌显得诚实：理想碎了，人还要继续生长。这也是它历久弥新的原因：旋律温柔，态度却毫不含糊，私人经验与公共关怀在此合而为一。",
    "key_line_original": "a myth has just been shattered",
    "key_line_zh": "一个神话刚刚破碎。",
    "listening_note_zh": "听全碟最安静的编曲之一，贝兹几乎像在说话；“宝宝笑得很多”一句是整首歌的暖意所在。",
    "sources": [
      "http://en.wikipedia.org/wiki/Come_from_the_Shadows",
      "https://www.onamrecords.com/artists/joan-baez"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "一个神话刚刚破碎，散落到四方，回到它来的故事书里；旁观者的心也许会疼，想修补裂痕，想找个正当的地方安放责备。这一段把人物写得具体，听者无法把他当成抽象的数字。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "两人谁也不知道未来会带来什么，只知道现在有了谈话和歌唱的空间；宝宝笑得很多，那是最重要的事。生活在废墟上继续。细节越日常，制度的残酷就越显得无可辩驳。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "等到能承受伤害与痛苦时，也许能得到的就不只是快乐的回忆。她拒绝数算走过同一条下坡路的夫妻，不愿把自己写成统计数字。歌声在此保持克制，反而让事实本身更有重量。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "只要继续生长，就无法预知何时重逢——也许会以两个刚刚被发现的新人的身份相遇。告别因此留了一扇门。这一笔是全歌情感的转折，值得反复聆听体会。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑合集页，兜底）",
      "url": "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314",
      "provider": "Apple Music",
      "version": "Joan Baez《The Complete A&M Recordings》合集版（含本专辑）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Musixmatch/Genius），故诚实标注为专辑合集页兜底，请在合集内点开本曲查看歌词。"
    }
  },
  "come-from-the-shadows::In the Quiet Morning": {
    "album": "Come from the Shadows",
    "album_year": 1972,
    "title": "In the Quiet Morning",
    "category": "C",
    "songwriters": [
      "Mimi Fariña"
    ],
    "language": "en",
    "theme_zh": "妹妹米米为珍妮丝·乔普林写的挽歌：安静的清晨里满是绝望，她的歌声曾响彻世界。",
    "interpretation_zh": "这首歌由贝兹的妹妹米米·法里尼亚创作，纪念1970年因过量用药去世的珍妮丝·乔普林，米米与汤姆·詹斯1971年的专辑中已收录，贝兹版则作为单曲打入 Billboard Hot 100 第69位。歌词不写乔普林的舞台辉煌，而写“那个可怜的女孩”：被不幸的潮汐抛掷、乘着灾难之海而来、沿着干线铁路而去。副歌的哼唱像无词的哀悼。姐妹二人的声音本就相似，贝兹唱米米的歌，更像一家人在为一代人的早逝守灵。",
    "key_line_original": "she cried out her song so loud",
    "key_line_zh": "她把歌唱得那样响亮。",
    "listening_note_zh": "听副歌无词的哼唱如何替代哭泣，以及贝兹清亮的嗓音与乔普林沙哑唱腔之间刻意的距离。",
    "sources": [
      "https://en.wikipedia.org/wiki/Mimi_Farina",
      "https://theseconddisc.com/2013/05/07/real-gones-duos-reviewed-tom-jans-and-mimi-farina-chet-atkins-and-les-paul-barbara-and-ernie/",
      "https://www.onamrecords.com/artists/joan-baez"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "安静的清晨里满是绝望，随后的几个小时里无人能弥补；那个可怜的女孩被不幸的潮汐抛掷，几乎来不及讲述自己的故事。贝兹的叙述不煽情，却让听者自己得出结论。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "她乘着灾难之海而来，沿着干线铁路而去；她曾走在歌手身边，也走在你身边，步伐掩不住一个孩子早已知道的折磨。意象简单而准确，是民谣写作最见功力之处。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "她把歌唱得那样响亮，整个世界都听见了——那是一首暴力的交响曲，是挣脱束缚的大西南。哼唱随之响起，像无词的哀悼。这一段与前后呼应，构成完整的叙事弧线。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "安静的清晨与绝望再次重现，歌在重复中淡出。挽歌没有给出安慰，只确认损失无法弥补，这正是它的诚实。听者在此被要求停下来，想一想这句话的分量。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Joan Baez 版）",
      "url": "https://www.shazam.com/track/5443237/in-the-quiet-morning-for-janis-joplin",
      "provider": "Shazam",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": ""
    }
  },
  "come-from-the-shadows::All the Weary Mothers of the Earth (People's Union #1)": {
    "album": "Come from the Shadows",
    "album_year": 1972,
    "title": "All the Weary Mothers of the Earth (People's Union #1)",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "疲惫的母亲、农民、工人与士兵终将休息：人民联合起来的那一天，将军会被自己的军队遗忘。",
    "interpretation_zh": "这是贝兹自创的“人民联盟第一号”，后来她又以西班牙语《Las Madres Cansadas》在1974年专辑中重唱。它像一首世俗的安息日圣歌：母亲们把婴儿交给众人怀抱，农民的额头被商人的眼泪打湿，工人们高唱“我们不再贫穷、没人再拥有我们”，士兵烧掉军装、边境的散兵坑无人把守。每一节都以“终将休息”收束，把革命写成休息的权利——不是夺取什么，而是终于可以停下来。这也是它历久弥新的原因：旋律温柔，态度却毫不含糊，私人经验与公共关怀在此合而为一。",
    "key_line_original": "all the weary mothers of the earth will finally rest",
    "key_line_zh": "世上所有疲惫的母亲终将休息。",
    "listening_note_zh": "听每节末尾“终将休息”的重复如何像摇篮曲一样安抚，又像口号一样坚定。",
    "sources": [
      "https://agreenmanreview.com/music-2/joan-baez-gracias-a-la-vida/",
      "http://en.wikipedia.org/wiki/Come_from_the_Shadows"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·母亲",
        "meaning_zh": "世上所有疲惫的母亲终将休息，人们会把她们的婴儿抱在怀里尽力照料；夕阳低垂在田野上，爱与音乐将抚慰她们。这一段把人物写得具体，听者无法把他当成抽象的数字。"
      },
      {
        "label_zh": "第二节·农民",
        "meaning_zh": "农民站在拖拉机与犁旁困惑不已，人们用商人的眼泪打湿他的额头——那些人终于看见自己对他做了什么，农民也将休息。细节越日常，制度的残酷就越显得无可辩驳。"
      },
      {
        "label_zh": "第三节·工人",
        "meaning_zh": "世界各地受苦的工人将再次歌唱，以雄壮的合唱告诉所有人：我们不再贫穷，因为再也没有人拥有我们。歌声在此保持克制，反而让事实本身更有重量。"
      },
      {
        "label_zh": "第四节·士兵",
        "meaning_zh": "当各国士兵烧掉军装、边境散兵坑无人把守，将军来检阅时，军队早已把他遗忘；世上的男人和女人终将休息。这一笔是全歌情感的转折，值得反复聆听体会。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑合集页，兜底）",
      "url": "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314",
      "provider": "Apple Music",
      "version": "Joan Baez《The Complete A&M Recordings》合集版（含本专辑）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Musixmatch/Genius），故诚实标注为专辑合集页兜底，请在合集内点开本曲查看歌词。"
    }
  },
  "come-from-the-shadows::To Bobby": {
    "album": "Come from the Shadows",
    "album_year": 1972,
    "title": "To Bobby",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "贝兹写给鲍勃·迪伦的公开信：你把我们留在游行的路上，如今夜里哭泣的声音还在等你。",
    "interpretation_zh": "歌名直接回应迪伦1964年的《To Ramona》——“拉蒙娜”是迪伦给贝兹的昵称，那首歌劝她离开政治；八年后贝兹反过来劝迪伦回来。她先以花与歌相迎，随即质问：斗争才刚开始，你就说担子太重、转身离开。她承认“没人能像你那样说”，也告诉他街上仍在游行，有小胜利也有大失败，但有喜悦、有希望、也有你的位置。迪伦后来在自传中承认，这首歌像公益广告一样从收音机里向他喊话。这也是它历久弥新的原因：旋律温柔，态度却毫不含糊，私人经验与公共关怀在此合而为一。",
    "key_line_original": "no one could say it like you said it",
    "key_line_zh": "没有人能像你那样说。",
    "listening_note_zh": "听她如何用最温柔的旋律说最严厉的话，副歌呼唤“Bobby”时既像旧情人也像同志。",
    "sources": [
      "https://americansongwriter.com/remember-when-joan-baez-wrote-a-song-that-called-out-bob-dylan-for-giving-up-on-protest-music-in-1972/",
      "https://faroutmagazine.co.uk/to-bobby-joan-baez-political-plea-to-bob-dylan/",
      "http://en.wikipedia.org/wiki/Come_from_the_Shadows"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "她说愿把花放在他脚边、为他轻声歌唱，希望话语能回到他心里；但他把众人留在游行的路上，说担子太重，而那时斗争才刚开始。贝兹的叙述不煽情，却让听者自己得出结论。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "她问：你听见夜里的声音吗，鲍勃？他们在为你哭泣；你看见晨光中的孩子吗？他们正在死去。呼唤既是质问也是求救。意象简单而准确，是民谣写作最见功力之处。"
      },
      {
        "label_zh": "中间段落",
        "meaning_zh": "她承认没有人能像他那样把话说出口，他的歌曾是运动的声音；如今时间短暂，还有许多工作要做，她只是在陈述事实。这一段与前后呼应，构成完整的叙事弧线。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "街上仍在游行，有小小的胜利也有大大的失败，但有喜悦、有希望，也有一个为他留着的位置。邀请始终敞开。听者在此被要求停下来，想一想这句话的分量。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，Joan Baez 版）",
      "url": "https://music.apple.com/us/album/to-bobby/1444153966?i=1444154746&uo=4",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": ""
    }
  },
  "come-from-the-shadows::Song of Bangladesh": {
    "album": "Come from the Shadows",
    "album_year": 1972,
    "title": "Song of Bangladesh",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "为1971年孟加拉国解放战争而写的挽歌：太阳西沉时，一百万人死去，而世界站在一旁观看。",
    "interpretation_zh": "1971年3月25日巴基斯坦军方镇压东巴基斯坦、达卡大学学生宿舍遭屠杀的消息传到美国，贝兹写下这首歌，在集会与校园演唱，并作为 A&M 的首支慈善单曲发行，收益经联合国儿童基金会用于孟加拉国教育项目。她没有参加乔治·哈里森的孟加拉国慈善演唱会，却以自己的方式持续发声。歌词把具体惨案与普遍规律并置：盲目执行命令的人、以土地为名牺牲人民的法律——这是一个古老故事的新版本。",
    "key_line_original": "when the sun sinks in the west",
    "key_line_zh": "当太阳在西方沉下。",
    "listening_note_zh": "听副歌中地名的反复呼唤如何像丧钟，贝兹的嗓音在学生宿舍一段压得极低。",
    "sources": [
      "https://www.onamrecords.com/artists/joan-baez",
      "https://www.tbsnews.net/splash/after-55-years-joan-baezs-requiem-bangladesh-gets-reimagined-bangla-1629311"
    ],
    "verse_sections": [
      {
        "label_zh": "副歌",
        "meaning_zh": "她反复呼唤孟加拉国的名字：当太阳在西方沉下，一百万孟加拉人死去。地名本身成了丧钟，每次重复都是一次哀悼。这一段把人物写得具体，听者无法把他当成抽象的数字。"
      },
      {
        "label_zh": "第一节",
        "meaning_zh": "孟加拉国的故事是古老故事的新版本：盲目执行命令的人，遵循国家赖以立足的法律，而那法律说，要为土地牺牲人民。细节越日常，制度的残酷就越显得无可辩驳。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "世界再次站在一旁，看着家庭被钉上十字架，看着年轻母亲空洞的眼睛，看着婴儿与季风雨和霍乱的苍蝇搏斗。歌声在此保持克制，反而让事实本身更有重量。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "大学的学生在夜里安睡，士兵闯入将他们射杀在床上，宿舍里尖叫四起，枕头被血浸透；随后还有少年被抽干鲜血的传闻，故事再次重演。这一笔是全歌情感的转折，值得反复聆听体会。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑合集页，兜底）",
      "url": "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314",
      "provider": "Apple Music",
      "version": "Joan Baez《The Complete A&M Recordings》合集版（含本专辑）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Musixmatch/Genius），故诚实标注为专辑合集页兜底，请在合集内点开本曲查看歌词。"
    }
  },
  "come-from-the-shadows::A Stranger in My Place": {
    "album": "Come from the Shadows",
    "album_year": 1972,
    "title": "A Stranger in My Place",
    "category": "C",
    "songwriters": [
      "Kenny Rogers",
      "Kin Vassy"
    ],
    "language": "en",
    "theme_zh": "我能看见一切——故乡、悲伤、自己的过错——唯独无法想象一个陌生人站在我的位置。",
    "interpretation_zh": "这首歌由肯尼·罗杰斯与金·瓦西创作，首录于罗杰斯与第一版乐队1970年的专辑，安妮·默里1971年的版本在加拿大乡村榜夺冠、美国乡村榜第27位。歌词以“我看见”层层推进：出生地、对方想要而自己没给的东西、争吵与过错、变坏的爱情的记忆，最后落到最痛的一句——必须习惯看见陌生人站在我的位置。贝兹把它放在政治歌曲之间，像提醒听者：公共生活之外，私人生活的失去同样真实。这也是它历久弥新的原因：旋律温柔，态度却毫不含糊，私人经验与公共关怀在此合而为一。",
    "key_line_original": "a stranger in my place",
    "key_line_zh": "一个陌生人站在我的位置。",
    "listening_note_zh": "听贝兹如何把乡村情歌唱得像民谣叙事，钢吉他的滑音像叹息一样托着每句“我看见”。",
    "sources": [
      "https://en.wikipedia.org/wiki/A_Stranger_in_My_Place",
      "http://en.wikipedia.org/wiki/Come_from_the_Shadows"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "叙述者看见出生的城镇、长大的地方、对方想要而自己从未给予的一切，也看见她脸上的悲伤与痛苦，却无法想象陌生人站在自己的位置。贝兹的叙述不煽情，却让听者自己得出结论。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他看见两人争吵的地方，承认自己错了，也看见自己不够坚强时对方的动摇；变坏的爱情的记忆，时间无法抹去。意象简单而准确，是民谣写作最见功力之处。"
      },
      {
        "label_zh": "桥段",
        "meaning_zh": "没有人像他那样了解她、知道什么会让她哭；回头看，他从未向她表明，如今独自躺着 想不通为什么。这一段与前后呼应，构成完整的叙事弧线。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "他看见她厌倦了不实现的梦，看见自己辜负的承诺；透过泪眼，他看见她脸上已无爱意，必须习惯陌生人站在自己的位置。听者在此被要求停下来，想一想这句话的分量。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，Anne Murray 版）",
      "url": "https://music.apple.com/cv/song/a-stranger-in-my-place/1440879592",
      "provider": "Apple Music",
      "version": "Anne Murray 版（热门单曲版）",
      "language": "en",
      "notes": "未找到贝兹版单曲歌词页；此为安妮·默里版，歌词与贝兹版大体相同。"
    }
  },
  "come-from-the-shadows::Tumbleweed": {
    "album": "Come from the Shadows",
    "album_year": 1972,
    "title": "Tumbleweed",
    "category": "D",
    "songwriters": [
      "Douglas Van Arsdale"
    ],
    "language": "en",
    "theme_zh": "像一株孤独的风滚草滚过空旷的平原：拔掉根之后，自由变成了风的奴隶。",
    "interpretation_zh": "这首歌的作者经专辑曲目表与 Qobuz 版权信息核实为道格拉斯·范·阿斯代尔（Douglas Van Arsdale），个别合辑误拼为 Van Arnsdale。歌词只有短短几节，却把流浪写到极致：风滚草、破车轮、嚎叫的郊狼，三个意象层层加重孤独。最锋利的是结尾的悖论——一旦拔掉所有根，人就成了风的奴隶；自由与无依原来是同一件事。贝兹在政治歌曲的间隙唱它，像给所有漂泊者留的一首小歌。",
    "key_line_original": "once I pulled all my roots free",
    "key_line_zh": "一旦我拔掉了所有的根。",
    "listening_note_zh": "听编曲如何留出大片空白模拟平原，贝兹的长音像风滚草一样滚动、停顿、再滚动。",
    "sources": [
      "http://en.wikipedia.org/wiki/Come_from_the_Shadows",
      "https://www.qobuz.com/dk-en/album/come-from-the-shadows-joan-baez/0060255758472"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "叙述者觉得自己像一株孤独的风滚草，滚过空旷的平原，像没人需要的东西，生命正在漂走。孤独先被写成无用感。这一段把人物写得具体，听者无法把他当成抽象的数字。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他又像一只破车轮，赶不上缓缓驶过的火车；他懂得郊狼的感受——在爱人离去后，嚎叫只是为了缓解痛苦。细节越日常，制度的残酷就越显得无可辩驳。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "他祈求大风继续吹，让他一直滚动下去，直到自然的寿命耗尽。漂泊从被动变成了主动的请求，像认命也像解脱。歌声在此保持克制，反而让事实本身更有重量。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "他只是风滚草，翻滚着前进；一旦拔掉所有根，他就成了风的奴隶。自由的代价在此被一句话说尽。这一笔是全歌情感的转折，值得反复聆听体会。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑合集页，兜底）",
      "url": "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314",
      "provider": "Apple Music",
      "version": "Joan Baez《The Complete A&M Recordings》合集版（含本专辑）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Musixmatch/Genius），故诚实标注为专辑合集页兜底，请在合集内点开本曲查看歌词。"
    }
  },
  "come-from-the-shadows::The Partisan": {
    "album": "Come from the Shadows",
    "album_year": 1972,
    "title": "The Partisan",
    "category": "C",
    "songwriters": [
      "Anna Marly",
      "Hy Zaret"
    ],
    "language": "en",
    "theme_zh": "法国抵抗运动的游击队员之歌：风穿过坟墓吹着，自由很快会来，我们将走出阴影——专辑标题即出于此。",
    "interpretation_zh": "原歌《La Complainte du partisan》1943年由俄裔作曲家安娜·马利作曲、法国抵抗运动领袖埃马纽埃尔·达斯捷作词，经 BBC 法语广播激励抵抗者；海·扎雷特的英文改编改变了结尾的意味——法语原版说“我们将被遗忘、回到阴影”，英文版却说“自由很快会来，我们将走出阴影”，专辑标题正取自此句。贝兹在本专辑中只唱英文版（不同于伦纳德·科恩英法交替的版本），署名列马利与扎雷特，未列达斯捷，本站据此说明。",
    "key_line_original": "then we'll come from the shadows",
    "key_line_zh": "那时我们将走出阴影。",
    "listening_note_zh": "听贝兹如何以行军般的稳定节奏唱逃亡，最后一节风穿过坟墓时，声音反而最明亮。",
    "sources": [
      "https://www.leonardcohenforum.com/viewtopic.php?t=15543&start=60&hilit=partisan&sid=0c351c9fdcde26f864c14837272f7e41&view=print",
      "http://en.wikipedia.org/wiki/Come_from_the_Shadows"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "敌人涌过边境，人们劝他投降，他做不到，于是拿起枪消失在山里。抵抗从拒绝投降开始，逃亡成为他的生活方式。贝兹的叙述不煽情，却让听者自己得出结论。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "没人问他是谁、要去哪里，知情者替他掩盖脚印；他改过太多次名字，失去了妻子和孩子，但他有许多朋友，有些就在身边。意象简单而准确，是民谣写作最见功力之处。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "一位老妇人把他们藏在阁楼里，士兵来了，她一声不吭地死去。庇护者的沉默与游击队员的坚持同样是抵抗。这一段与前后呼应，构成完整的叙事弧线。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "清晨他们还有三个人，傍晚只剩他一个，但他必须继续，边境是他的监狱；风穿过坟墓吹着，自由很快会来，他们将走出阴影。听者在此被要求停下来，想一想这句话的分量。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑合集页，兜底）",
      "url": "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314",
      "provider": "Apple Music",
      "version": "Joan Baez《The Complete A&M Recordings》合集版（含本专辑）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Musixmatch/Genius），故诚实标注为专辑合集页兜底，请在合集内点开本曲查看歌词。"
    }
  },
  "come-from-the-shadows::Imagine": {
    "album": "Come from the Shadows",
    "album_year": 1972,
    "title": "Imagine",
    "category": "C",
    "songwriters": [
      "John Lennon",
      "Yoko Ono"
    ],
    "language": "en",
    "theme_zh": "想象没有天堂、没有国家、没有财产：列侬与小野洋子的和平宣言，成为专辑的收尾祈祷。",
    "interpretation_zh": "《Imagine》1971年发行，是列侬个人生涯最畅销的单曲；歌词与概念多来自小野洋子1964年的诗集《葡萄柚》，列侬生前承认应署名列侬/小野，2017年她正式获得共同创作署名——本专辑当年只署列侬一人，本站按现行署名列两人并注明。贝兹在《The Partisan》之后以它收尾，逻辑完整：先走出阴影，再想象一个没有阴影的世界。她的演唱比原版更像圣歌，没有钢琴的亲密，多了集体的祈祷感。",
    "key_line_original": "you may say I'm a dreamer",
    "key_line_zh": "你可以说我是个梦想家。",
    "listening_note_zh": "对比列侬原版的钢琴与贝兹版的乐队编曲，听同一首歌如何从私人呢喃变成公共宣言。",
    "sources": [
      "https://en.wikipedia.org/wiki/Imagine_(song)",
      "http://en.wikipedia.org/wiki/Come_from_the_Shadows"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "想象没有天堂，试一试并不难；脚下没有地狱，头顶只有天空；想象所有的人都为今天而活。信仰的框架先被轻轻移开。这一段把人物写得具体，听者无法把他当成抽象的数字。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "想象没有国家，这不难做到；没有什么值得杀戮或牺牲，也没有宗教；想象所有的人都生活在和平之中。边界随之消失。细节越日常，制度的残酷就越显得无可辩驳。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "你可以说我是梦想家，但我不是唯一的一个；希望有一天你会加入我们，世界将成为一体。梦想被说成邀请而非命令。歌声在此保持克制，反而让事实本身更有重量。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "想象没有财产，你能做到吗？没有贪婪与饥饿的需要，人类皆兄弟；想象所有的人共享整个世界，副歌再次响起作结。这一笔是全歌情感的转折，值得反复聆听体会。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，John Lennon 原唱版）",
      "url": "https://www.shazam.com/song/1443221878/imagine",
      "provider": "Shazam",
      "version": "John Lennon 原唱版",
      "language": "en",
      "notes": "未找到贝兹版单曲歌词页；此为列侬原唱版，歌词与贝兹版相同。"
    }
  },
  "where-are-you-now-my-son::Only Heaven Knows": {
    "album": "Where Are You Now, My Son?",
    "album_year": 1973,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "这是贝兹自创的开场小曲，完整题名常作《Only Heaven Knows (Ah, the Sad Wind Blows)》，也曾作单曲发行。她以“亲爱的”反复呼唤对方，承认自己迷失方向，请对方讲讲两人如何相遇。年龄差被坦然说出：她年长许多，对方年轻许多，夏日的花丛里她偏偏摘了那朵玫瑰。结尾的请求很卑微——抱住我，告诉我疼痛会离开；若疼痛真能离开，只有上天知道。悲风的副歌句像叹息，把私密的情歌吹得清冷。",
    "key_line_original": "only heaven knows",
    "key_line_zh": "只有上天知道。",
    "language": "en",
    "listening_note_zh": "听“悲伤的风”一句如何像副歌的叹息反复回来，短短两分半把迷路感收束在标题句上。",
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 合辑页，兜底）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为合辑页兜底，请在合辑内点开本曲查看歌词。",
      "provider": "Apple Music",
      "url": "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314",
      "version": "Joan Baez 版（收于 The Complete A&M Recordings）"
    },
    "songwriters": [
      "Joan Baez"
    ],
    "sources": [
      "https://en.m.wikipedia.org/wiki/Where_Are_You_Now,_My_Son%3F",
      "https://www.onamrecords.com/artists/joan-baez/discography?page=1"
    ],
    "theme_zh": "副标题“啊，悲伤的风在吹”：一段曾如上天堂的恋情迷了路，年长者爱上年少者，只求疼痛离去。",
    "title": "Only Heaven Knows",
    "verse_sections": [
      {
        "label_zh": "开头",
        "meaning_zh": "她说两人仿佛去过天堂，如今她却迷了路；雾气升起时，她请对方讲讲他们如何相遇、把知道的都告诉她。甜蜜的记忆与当下的迷失并置，悲风在每句间吹过。"
      },
      {
        "label_zh": "中间段",
        "meaning_zh": "她坦承自己年长许多、对方年轻许多，事情就是这样；两人站在一起曾经很好看，夏日繁花之中她摘下的是玫瑰。年龄差不被掩饰，反而成为这段感情的注脚。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "她请对方在悲风中抱住自己，告诉她疼痛会离开、事情会如何发展。若疼痛真有离开的一天，那答案不在人间——只有上天知道，请求因此带着认命。"
      }
    ]
  },
  "where-are-you-now-my-son::Less Than the Song": {
    "album": "Where Are You Now, My Son?",
    "album_year": 1973,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "霍伊特·埃克斯顿是与贝兹同属A&M的词曲作者，以《Joy to the World》《The Pusher》等歌闻名；他自己的同名专辑也在1973年发行。歌名本身就是一句自白：人不及歌伟大，却比自以为的更有潜力。童年白日梦、青年航海的人生被压缩进主歌，副歌则转向同行者——站在我身边，我跌倒时拉住我的手；成长中分享的力量，正是他最需要的东西。贝兹唱它时少了埃克斯顿的粗粝，多了清亮的恳切，像把谦卑唱成一种力量。",
    "key_line_original": "I am less than the song I am singing",
    "key_line_zh": "我不及我正在唱的这首歌。",
    "language": "en",
    "listening_note_zh": "听贝兹如何把自谦的开场唱得昂扬，副歌的邀请因此不显软弱，反而像并肩同行的承诺。",
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，Hoyt Axton 原作者版）",
      "language": "en",
      "notes": "未找到贝兹版单曲歌词页；此为作者本人版本，歌词与贝兹版大体相同。",
      "provider": "Apple Music",
      "url": "http://music.apple.com/ca/song/less-than-the-song/1452817443",
      "version": "Hoyt Axton 版（词曲作者本人）"
    },
    "songwriters": [
      "Hoyt Axton"
    ],
    "sources": [
      "https://en.wikipedia.org/wiki/Hoyt_Axton",
      "https://en.m.wikipedia.org/wiki/Where_Are_You_Now,_My_Son%3F"
    ],
    "theme_zh": "歌者自谦“不及我所唱的歌”，却也发现自己比原以为的更能成长，并请爱人并肩扶持。",
    "title": "Less Than the Song",
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "他说自己不及所唱的歌，却比原以为的自己更多；童年曾在白日梦里度过，青年时曾出海航行。谦卑与自信在同一句里并存，成长的线索就此展开。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "他请对方站在他要去的方向旁，在他踉跄跌倒时拉住他的手；人在成长中彼此分享的力量，正是他最需要的东西。陪伴被写成比才华更重要的支撑。"
      },
      {
        "label_zh": "后段",
        "meaning_zh": "不同的头脑、不同的变化接踵而至，梦想被肯定为真实。歌曲在人生阅历与亲密关系之间往返，最后回到开头的自白：不及歌，却仍在长大。"
      }
    ]
  },
  "where-are-you-now-my-son::A Young Gypsy": {
    "album": "Where Are You Now, My Son?",
    "album_year": 1973,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "AllMusic称这是贝兹最好的自创曲之一，旋律是传统的民谣叙事腔。歌里的小流浪者四处漂泊，寻找善意与栖身之所，喝酒、跳舞，遇见让她感到安全的人；听者很容易把她想成一位少女或成年女子，直到最后一句才揭晓：她独自一人，年仅两岁。这个反转既俏皮又心酸——有乐评认为灵感来自贝兹年幼的儿子，也有人把它读作对流浪儿童与无家者的普遍关怀。可靠的二手解读不多，本站只按已核实的故事梗概介绍，不编造细节。",
    "key_line_original": "a young gypsy",
    "key_line_zh": "一个年轻的吉普赛人。",
    "language": "en",
    "listening_note_zh": "听叙事如何一路轻快推进，直到最后一句揭晓年龄，整首歌的意味在结尾被重新照亮。",
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 合辑页，兜底）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为合辑页兜底，请在合辑内点开本曲查看歌词。",
      "provider": "Apple Music",
      "url": "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314",
      "version": "Joan Baez 版（收于 The Complete A&M Recordings）"
    },
    "songwriters": [
      "Joan Baez"
    ],
    "sources": [
      "https://en.m.wikipedia.org/wiki/Where_Are_You_Now,_My_Son%3F",
      "https://www.musicindustryhowto.com/songs-about-being-2-years-old/",
      "https://www.grunge.com/2135231/flop-songs-1973-can-not-help-but-love/"
    ],
    "theme_zh": "一个年轻的吉普赛流浪者四处寻找善意与家，喝酒跳舞、被人收留，结尾才揭晓她只有两岁。",
    "title": "A Young Gypsy",
    "verse_sections": [
      {
        "label_zh": "故事前段（概括）",
        "meaning_zh": "年轻的吉普赛人四处流浪，寻找善意与一个家。她喝酒、跳舞，在旅途中遇见让她感到安全的人。叙事的口吻轻快，像一首传统的流浪者民谣，听者自然把她想成年长者。"
      },
      {
        "label_zh": "故事后段（概括）",
        "meaning_zh": "流浪与被收留的片段继续累积，家的渴望始终未被真正满足。歌曲的温情来自陌生人的善意，而非任何固定的归宿，漂泊感因此一直悬在歌里。"
      },
      {
        "label_zh": "结尾揭晓",
        "meaning_zh": "最后一句给出反转：这位年轻的吉普赛人独自一人，只有两岁。前文的喝酒跳舞瞬间变成孩童的游戏与想象，流浪的浪漫被拉回现实——一个需要被照顾的孩子。"
      }
    ]
  },
  "where-are-you-now-my-son::Mary Call": {
    "album": "Where Are You Now, My Son?",
    "album_year": 1973,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "这是妹妹米米·法里尼亚的作品，姐妹俩在本碟共同演绎，米米多年后在个人专辑《Solo》中重录。玛丽·考尔是“群山的珍宝”：父母都不在了，生活待她残酷，可某种精神从一开始就给了她勇气与心；她与兄弟姐妹一起辛勤劳作，大地以鼠尾草、野百里香与芸香回报她，让她挣得生计、熬过难关。当她终于遇见绝望，一位好心人把她抱在怀里安慰。副歌反复说她从不踉跄、从不跌倒，银星与百合为这个年轻人的渴望而呼唤。",
    "key_line_original": "you never stumble, you never fall",
    "key_line_zh": "你从不踉跄，你从不跌倒。",
    "language": "en",
    "listening_note_zh": "听姐妹的和声如何托起副歌的呼唤，山野植物的意象让坚韧带着泥土与草药的气息。",
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，Joan Baez 版）",
      "language": "en",
      "notes": "已打开验证，页面标题为 Song with Lyrics by Joan Baez；抓取文本未显示歌词全文，请在 Apple Music 内查看。",
      "provider": "Apple Music",
      "url": "https://music.apple.com/us/song/mary-call/1442853187",
      "version": "Joan Baez 版"
    },
    "songwriters": [
      "Mimi Fariña"
    ],
    "sources": [
      "https://mimiandrichardfarina.com/mimi-discography.html",
      "https://faroutmagazine.co.uk/mimi-farina-the-reluctant-folk-icon/"
    ],
    "theme_zh": "山里的孤女玛丽·考尔父母双亡、靠劳作自立，绝望时遇见好心人，歌颂她从不跌倒的坚韧。",
    "title": "Mary Call",
    "verse_sections": [
      {
        "label_zh": "副歌",
        "meaning_zh": "歌者呼唤玛丽·考尔：她从不踉跄、从不跌倒，银星与百合为这个年轻人的渴望而呼唤。她是群山的珍宝，是所有人中最亲爱的，赞美先于苦难登场。"
      },
      {
        "label_zh": "第一节",
        "meaning_zh": "父母都已不在，生活待她十分残酷，但某种精神从一开始就带走了她，给她勇气与心。她与兄弟姐妹并肩劳作，努力到大地都为之骄傲，苦难被写得具体而克制。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "大地回报她鼠尾草、野百里香与芸香，让她挣得生计、熬过难关。副歌再起时，她站得笔直高大，风会扫过、河流会落下，坚韧与自然同律。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "当她终于遇见绝望，一位好心人来到她身边，把她抱在怀里说话。她累得无力争辩，只意识到自己已尽了力；总会有个地方，让她把鲜亮的丝带系进头发。"
      }
    ]
  },
  "where-are-you-now-my-son::Rider, Pass By": {
    "album": "Where Are You Now, My Son?",
    "album_year": 1973,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "这首自创曲在专辑发行前的1972年12月已进入她的现场歌单。关于它的可靠二手资料很少：一位乐评人称它是一首“过于隐晦的、为同性恋权利辩护”的歌，并把它与《Love Song to a Stranger》并列为贝兹写爱情与男女角色的作品；这一读法只有单一来源，本站标注为一家之言。仅从标题与主题看，歌的核心姿态是请骑手路过——不挽留、不占有，让来者继续前行。逐段结构无可靠来源可核，本站用较宽泛的分段概括，不编造具体情节。",
    "key_line_original": "rider, pass by",
    "key_line_zh": "骑手，请路过吧。",
    "language": "en",
    "listening_note_zh": "听标题句的反复如何像一道送别的手势，留意它与前后两首米米作品之间的情绪转换。",
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，Joan Baez 版）",
      "language": "en",
      "notes": "搜索结果已核对标题、演唱者与时长；页面歌词全文请在 Apple Music 内查看。",
      "provider": "Apple Music",
      "url": "https://music.apple.com/us/song/rider-pass-by/1425148681",
      "version": "Joan Baez 版"
    },
    "songwriters": [
      "Joan Baez"
    ],
    "sources": [
      "https://www.eruditorumpress.com/blog/queen-shit-the-case-for-joan-baez",
      "https://www.moshpit.com/joan-baez-gannon-college-dec-10-1972/"
    ],
    "theme_zh": "贝兹自创曲，以“骑手，请路过”的呼唤写放手与边界；有乐评读作隐晦地为同性恋权利辩护。",
    "title": "Rider, Pass By",
    "verse_sections": [
      {
        "label_zh": "主题概括（结构待核）",
        "meaning_zh": "歌曲以“骑手，请路过”的呼唤为核心：面对来者，歌者选择的不是挽留或占有，而是放行。这一姿态与贝兹同期写爱情的歌相通——亲密不等于束缚，尊重对方的路。"
      },
      {
        "label_zh": "一种读法（单一乐评来源）",
        "meaning_zh": "有乐评人把这首歌读作隐晦地为同性恋权利辩护，认为它的隐晦正是1973年语境下的自我保护。此说未见其他来源印证，本站只作为参考读法呈现，不作定论。"
      },
      {
        "label_zh": "结尾意味（概括）",
        "meaning_zh": "路过而非停留的意象贯穿全歌：骑手终将远去，歌者留在原地目送。放手在这里不是冷漠，而是一种克制的祝福，与专辑整体的见证与告别主题相呼应。"
      }
    ]
  },
  "where-are-you-now-my-son::Best of Friends": {
    "album": "Where Are You Now, My Son?",
    "album_year": 1973,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "米米·法里尼亚的这首歌与《Mary Call》原是她一张未发行个人专辑的曲目，由姐妹俩在本碟录制，后来米米在1985年《Solo》中重录。歌的命题简单而成熟：两人未必是最好的恋人，但若由她说了算，他们会永远是最好的朋友。她想象自己年老时坐在门廊上、膝边堆着针织活，遇见对方时问一句“你不就是那个人吗，当年多好玩”；也想象对方一年后重现，她会张开双臂拥抱，看他再笑一会儿。告别不带怨气，友谊成为爱情的延续。",
    "key_line_original": "we'll always be the best of friends",
    "key_line_zh": "我们永远会是最好的朋友。",
    "language": "en",
    "listening_note_zh": "听副歌的轻快与“啦啦啦”如何把告别唱得明亮，姐妹和声让友谊的承诺显得可信。",
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Mimi Farina 原作者版）",
      "language": "en",
      "notes": "已打开验证，为词曲作者本人1985年版本；歌词与贝兹版大体相同。",
      "provider": "Shazam",
      "url": "https://www.shazam.com/song/1444053727/best-of-friends",
      "version": "Mimi Farina 版（Solo, 1985）"
    },
    "songwriters": [
      "Mimi Fariña"
    ],
    "sources": [
      "https://mimiandrichardfarina.com/solo.html",
      "https://faroutmagazine.co.uk/mimi-farina-the-reluctant-folk-icon/"
    ],
    "theme_zh": "我们未必是最好的恋人，却会永远是最好的朋友——米米写给旧爱的温柔告别。",
    "title": "Best of Friends",
    "verse_sections": [
      {
        "label_zh": "副歌",
        "meaning_zh": "她说两人未必总是最好的恋人，但若由她来判断，他们会永远是最好的朋友。命题一开始就摆明：爱情可以退场，友谊不必，关系被重新命名而非终结。"
      },
      {
        "label_zh": "第一节·年老想象",
        "meaning_zh": "她想象自己年老时坐在门廊上，膝边围着针织活，遇见对方时礼貌地问：你不就是那个人吗，当年我们多开心。重逢被写得家常而温暖，没有戏剧性的纠缠。"
      },
      {
        "label_zh": "第二节·一年后想象",
        "meaning_zh": "她也想象对方一年后重新出现；若真如此，她会张开双臂抱住他，看他再笑一会儿。两种未来——远年的偶遇与近年的重逢——都被温柔接纳。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "副歌再起，命题被重复确认，随后是轻松的哼唱。告别在哼唱里收尾，像把一段感情轻轻放下，又把朋友留在身边。"
      }
    ]
  },
  "where-are-you-now-my-son::Windrose": {
    "album": "Where Are You Now, My Son?",
    "album_year": 1973,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "《Windrose》是贝兹的钢琴小品，没有歌词——多份资料明确标注它为器乐曲，1980年Pickwick的黑胶再版甚至删去了它。标题“风玫瑰”是地图与罗盘上指示方位的星形图，放在一面关于流浪、告别与友谊的歌之后，像一次停顿与定向：听者从纳什维尔的歌声里抬起头，准备翻面进入河内的轰炸声。没有词句可译，本站按器乐曲介绍，只谈它的位置与意象，不虚构歌词内容。",
    "key_line_original": "Windrose (instrumental)",
    "key_line_zh": "《风玫瑰》（器乐曲，无歌词）。",
    "language": "en",
    "listening_note_zh": "把它当作翻面前的呼吸：钢琴的宁静与第二面开头的轰炸录音形成全碟最强烈的对照。",
    "lyrics_link": {
      "label": "试听外链（Apple Music 合辑页，器乐曲无歌词）",
      "language": "en",
      "notes": "本曲为无歌词钢琴器乐，此链接仅供试听定位，诚实标注为合辑页兜底。",
      "provider": "Apple Music",
      "url": "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314",
      "version": "Joan Baez 版（收于 The Complete A&M Recordings）"
    },
    "songwriters": [
      "Joan Baez"
    ],
    "sources": [
      "https://www.richardhess.com/joan/joan200.htm",
      "https://groups.google.com/g/rec.music.folk/c/BI4N4kmWiCg"
    ],
    "theme_zh": "无歌词的钢琴器乐曲，“风玫瑰”指罗盘上的风向图，是第一面收尾的静默过渡。",
    "title": "Windrose",
    "verse_sections": [
      {
        "label_zh": "器乐曲说明",
        "meaning_zh": "本曲为钢琴器乐，没有演唱与歌词，因此没有逐段歌词大意。标题“风玫瑰”指罗盘方位图，暗示方向与远行，与本面多首流浪、路过、告别的歌在意象上相连。"
      },
      {
        "label_zh": "在专辑中的位置",
        "meaning_zh": "它排在第一面最后、标题曲之前，起过渡作用：前面的歌是私密的情歌与友谊，翻面后是河内轰炸的实地录音。这段无词的宁静让听者先安静下来，再进入见证。"
      },
      {
        "label_zh": "版本说明",
        "meaning_zh": "1980年Pickwick黑胶再版删去了本曲，因此部分再版听不到它；《The Complete A&M Recordings》合辑则完整收录。寻找本曲时请认准完整版本。"
      }
    ]
  },
  "where-are-you-now-my-son::Where Are You Now, My Son?": {
    "album": "Where Are You Now, My Son?",
    "album_year": 1973,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "1972年12月，贝兹与巴里·罗莫、迈克尔·艾伦、律师特尔福德·泰勒赴河内送圣诞邮件，赶上美军为期十一天的“圣诞轰炸”。她在统一酒店（今索菲特传奇大都会酒店）的防空洞里录下十五小时磁带，剪成这首约21分42秒、占满整面的作品：她自称这是“一首由我写作、朗诵并演唱的民谣”，其间叠入孩子笑声、警报、炸弹落下、妇女歌唱、防空洞里的谈话、被击落飞行员的记者会，以及平安夜被爆炸打断的礼拜。标题来自一位母亲在轰炸后寻找儿子的反复呼喊。1974年她还录了法语版。",
    "key_line_original": "where are you now, my son?",
    "key_line_zh": "你现在在哪里，我的儿子？",
    "language": "en",
    "listening_note_zh": "请整段听完：演唱段落与实地声音的交替本身就是结构，警报与爆炸声不是效果，而是证据。",
    "lyrics_link": {
      "label": "试听/歌词外链（Apple Music 合辑页，兜底）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页；本曲含大量朗诵与实地录音，歌词页通常只收演唱部分。故诚实标注为合辑页兜底，请在合辑内点开本曲查看。",
      "provider": "Apple Music",
      "url": "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314",
      "version": "Joan Baez 版（收于 The Complete A&M Recordings）"
    },
    "songwriters": [
      "Joan Baez"
    ],
    "sources": [
      "https://en.m.wikipedia.org/wiki/Where_Are_You_Now,_My_Son%3F",
      "https://www.britannica.com/topic/Where-Are-You-Now-My-Son",
      "https://faroutmagazine.co.uk/behind-joan-baez-vietnam-war-project/"
    ],
    "theme_zh": "整面黑胶的见证：演唱、朗诵与河内轰炸实地录音交织，标题来自一位寻找儿子的母亲的呼喊。",
    "title": "Where Are You Now, My Son?",
    "verse_sections": [
      {
        "label_zh": "实地录音·开场",
        "meaning_zh": "作品以战争的声音开场：飞机轰鸣与远处爆炸的闷响先于歌声到来。贝兹在封套上说明，这些声音录自她的便携录音机，包括警报、炸弹落下与防空洞里共享的时刻，听者被直接放进河内的夜里。"
      },
      {
        "label_zh": "演唱段·母亲与废墟",
        "meaning_zh": "歌声唱起走向战场总让人落泪：黎明泛红，年轻女孩用自行车载着给死者的花；一位老妇人在弹坑与瓦砾间拾捡布片与鞋，唯一的儿子昨夜已被埋在她脚下。人们说战争结束了，她却问：你现在在哪里，我的儿子？"
      },
      {
        "label_zh": "演唱段·老人与孩子",
        "meaning_zh": "她扶住一位步履蹒跚、白须的老人，对方微笑落泪，用德语轻声道谢。村镇路边的孩子围着他们笑，丧带标明昨夜失去的亲人，孩子们仅会的英文是几位美国领导人的名字。副歌的追问再次响起。"
      },
      {
        "label_zh": "朗诵与防空洞声音",
        "meaning_zh": "演唱之间叠入朗诵与实地人声：警报响起时人们带孩子与毯子躲进混凝土防空洞，在里面唱歌、说笑、在墙上画画，谈论恐惧与死亡。录音里还有同行者迈克尔·艾伦的叙述声与各国避难者的交谈。"
      },
      {
        "label_zh": "演唱段·飞行员与平安夜",
        "meaning_zh": "歌中写到六名被击落的美国飞行员的记者会，也写到平安夜众人在酒店大堂庆祝、礼拜被爆炸打断后退回防空洞。施暴者与受难者被放进同一首歌，追问因此指向所有人的儿子。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "副歌的问句在结尾收束全曲：听说战争结束了，那么你现在在哪里，我的儿子？问题没有答案。贝兹在封套上写，她把这份因偶然身处历史现场而得的礼物，尽可能清晰有力地传递给听者。"
      }
    ]
  },
  "gracias-a-la-vida::Gracias a la Vida": {
    "album": "Gracias a la Vida",
    "album_year": 1974,
    "title": "Gracias a la Vida",
    "category": "B",
    "songwriters": [
      "Violeta Parra"
    ],
    "language": "es",
    "theme_zh": "逐一感谢生活赐予的眼睛、耳朵、语言、双脚、心与笑泪，最后把自己的歌汇入众人的歌。",
    "interpretation_zh": "智利新歌运动先驱薇奥莱塔·帕拉1966年发表此歌，收在她生前最后一张专辑中，次年她自尽身亡，因此这份感恩常被听成告别与遗言。歌词像一份身体的清单：能分辨黑白与星空的眼睛、能录下虫鸣与机器声的耳朵、能说出母亲与朋友的语言、走过城市与荒漠的双脚。贝兹在1973年智利政变后以它为专辑命名并开场，感恩便不只是个人抒情，而是在暴力之后仍肯定生活、把歌声交还给人民的姿态。她后来称这首歌几乎成了自己的主题歌，因为它在独裁之下不喊口号，而是以感谢作答。",
    "key_line_original": "Gracias a la vida que me ha dado tanto",
    "key_line_zh": "感谢生活，它给了我这么多。",
    "listening_note_zh": "听每节开头同一句感恩如何层层推进，到结尾由“我”扩大为“我们所有人”。",
    "sources": [
      "https://en.wikipedia.org/wiki/Gracias_a_la_Vida_(album)",
      "https://faroutmagazine.co.uk/joan-baez-theme-song/",
      "https://www.letras.com/baez-joan/362016/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·眼睛",
        "meaning_zh": "她感谢生活给了她一双眼睛：睁开时能分辨黑与白，望见高空的星辰，也能在人群中找到所爱之人。观看既是认识世界，也是认出爱人的能力。"
      },
      {
        "label_zh": "第二节·耳朵",
        "meaning_zh": "她感谢听觉能收纳广阔的声音，从夜里的虫鸣、鸟叫到锤子、涡轮、犬吠与暴雨，最后落到爱人温柔的嗓音。世界先以嘈杂进入，再被亲密的声音安放。"
      },
      {
        "label_zh": "第三节·语言",
        "meaning_zh": "声音与字母让她能思考、能宣告，能说出母亲、朋友、兄弟这些关系之名；语言像光，照亮她所爱之人灵魂要走的路。意象虽简单，情绪却被推进了一层，值得对照原文慢慢读。"
      },
      {
        "label_zh": "第四节·双脚",
        "meaning_zh": "她感谢疲惫的双脚带她走过城市、水洼、海滩、荒漠、山岭与平原，也走进爱人的房子、街道和院子。人生阅历被写成脚步的累积。贝兹的演唱在这里放慢，让这一层意思沉下来。"
      },
      {
        "label_zh": "第五节·心",
        "meaning_zh": "心脏在胸中震动，是因为她看见人类智慧的成果，看见善与恶相距多远，也看见爱人清澈眼睛的深处。感受与判断在这里合而为一。短短几句，把全歌的情绪又往深处推了一步。"
      },
      {
        "label_zh": "第六节·笑与泪",
        "meaning_zh": "生活给了她笑，也给了她哭，使她能分辨幸福与破碎；两者是构成她歌声的两种材料，而她的歌最终与听众、与所有人的歌成为同一首。这一段与前后段落呼应，合起来才是完整的画面。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整西班牙语歌词（Letras.com，Joan Baez 版）",
      "url": "https://www.letras.com/baez-joan/362016/",
      "provider": "Letras.com",
      "version": "Joan Baez 版",
      "language": "es",
      "notes": "已打开验证为贝兹版完整西班牙语歌词。搜索到的Shazam贝兹页歌词混入Mercedes Sosa现场介绍等异文，不采用；未找到可信Musixmatch/Genius贝兹版页。"
    }
  },
  "gracias-a-la-vida::Llegó Con Tres Heridas": {
    "album": "Gracias a la Vida",
    "album_year": 1974,
    "title": "Llegó Con Tres Heridas",
    "category": "C",
    "songwriters": [
      "Miguel Hernández",
      "Joan Manuel Serrat"
    ],
    "language": "es",
    "theme_zh": "一个人带着三处伤口而来：爱情之伤、死亡之伤、生命之伤，三者彼此轮换、无法分开。",
    "interpretation_zh": "歌词出自西班牙诗人米格尔·埃尔南德斯：他站在共和国一边参加内战，战后被佛朗哥政权囚禁，1942年在狱中病逝，年仅31岁。加泰罗尼亚歌手霍安·曼努埃尔·塞拉特后来为他的诗谱曲，让被压制的诗重新被唱出来。全诗极短，只把爱、死、生三处伤口反复排列，顺序每节不同，像伤口在身体里轮流发作。贝兹唱得克制而缓慢，在专辑里紧接感恩之歌之后，提醒听者：肯定生活的人，身上也带着伤。放在政变后的专辑里，西班牙内战的旧伤与智利的新伤彼此映照，听者很难只把它当情诗。",
    "key_line_original": "la del amor, la de la muerte, la de la vida",
    "key_line_zh": "爱情之伤，死亡之伤，生命之伤。",
    "listening_note_zh": "留意三处伤口每节顺序的变化，旋律的重复让它像一句无法摆脱的判词。",
    "sources": [
      "http://www.britannica.com/eb/article-9040178/Miguel-Hernandez",
      "https://chords.lacuerda.net/joan_baez/llego_con_tres_heridas",
      "https://en.wikipedia.org/wiki/Gracias_a_la_Vida_(album)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "他带着三处伤口来到世上，先说爱情，再说死亡，最后是生命本身。爱与死被并置，仿佛相爱从一开始就包含失去。民间歌谣的直白，正是这一段打动人的地方。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他带着三处伤口走来，这次顺序变成生命、爱情、死亡。活着先于一切，爱在中间，死亡收尾，是更接近人生次序的排列。意象虽简单，情绪却被推进了一层，值得对照原文慢慢读。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "最后说话者把伤口认到自己身上：我带着生命、死亡与爱情三处伤。旁观的“他”变成亲历的“我”，诗也从描述变成自白，贝兹重复演唱使这份自认更沉重。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整西班牙语歌词（LaCuerda，Joan Baez 版）",
      "url": "https://chords.lacuerda.net/joan_baez/llego_con_tres_heridas",
      "provider": "LaCuerda",
      "version": "Joan Baez 版",
      "language": "es",
      "notes": "已由搜索结果验证该贝兹版页面含完整西班牙语歌词（附和弦）。Letras贝兹页抓取时正文为空，故改用此页；未找到可信Shazam/Musixmatch/Genius贝兹版页。"
    }
  },
  "gracias-a-la-vida::La Llorona": {
    "album": "Gracias a la Vida",
    "album_year": 1974,
    "title": "La Llorona",
    "category": "D",
    "songwriters": [
      "Traditional Mexican"
    ],
    "language": "es",
    "theme_zh": "对“哭泣的女人”倾诉：自嘲如青辣椒般辛辣却可口，哀叹昨日风光今日成影，仍誓言爱到生命尽头。",
    "interpretation_zh": "这是墨西哥特万特佩克地峡的传统歌曲，与亡灵节的氛围相连，但歌词本身更像一首情歌挽歌，而非直接讲述溺子传说的故事。1941年前后作家安德烈斯·埃内斯特罗萨在当地听到此歌并加以推广，可能还添写过歌节；此后版本众多，歌手各自挑选段落。贝兹只选了四节：自嘲、荣光消逝、无声的哀痛与至死不渝的誓言。她以缓慢的华尔兹节奏唱出，像在夜里对着一个既是爱人又是亡魂的身影说话。贝兹没有渲染传说中的恐怖，而是把哀伤唱得亲密，使亡魂与爱人几乎重叠。",
    "key_line_original": "aunque la vida me cueste, no dejaré de quererte",
    "key_line_zh": "哪怕付出生命，我也不会停止爱你。",
    "listening_note_zh": "听每节末尾呼唤“llorona”时的拖长音，哀伤与亲昵在同一个称呼里。",
    "sources": [
      "https://en.wikipedia.org/wiki/La_Llorona_(song)",
      "https://www.letras.com/baez-joan/362938/",
      "https://en.wikipedia.org/wiki/Gracias_a_la_Vida_(album)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "众人叫他“黑人”，他却说自己虽然黑，却多情；他把自己比作青辣椒，辛辣却可口。这段自嘲带着民间歌谣的幽默，也先把说话者的身份亮出来。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他哀叹昨日的自己曾如奇迹般耀眼，如今连影子都不是。荣光与衰败对照，是这首歌最刺痛的一节：失去的不只是爱人，还有从前的自己。贝兹的演唱在这里放慢，让这一层意思沉下来。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "别人以为他没有哀痛，因为看不见他哭；他回答，有些死者不发出声响，痛苦反而更大。沉默在这里不是无情，而是痛到无声。短短几句，把全歌的情绪又往深处推了一步。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "最后他向天蓝色的“哭泣女人”发誓，哪怕付出生命也不会停止爱她。誓言把挽歌推向极端：爱被说成比命更重的东西。这一段与前后段落呼应，合起来才是完整的画面。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整西班牙语歌词（Letras.com，Joan Baez 版）",
      "url": "https://www.letras.com/baez-joan/362938/",
      "provider": "Letras.com",
      "version": "Joan Baez 版",
      "language": "es",
      "notes": "已打开验证为贝兹版歌词，共四节；此歌版本极多，外链只对应贝兹所选段落，并非所谓完整定本。"
    }
  },
  "gracias-a-la-vida::El Preso Número Nueve": {
    "album": "Gracias a la Vida",
    "album_year": 1974,
    "title": "El Preso Número Nueve",
    "category": "C",
    "songwriters": [
      "Roberto Cantoral"
    ],
    "language": "es",
    "theme_zh": "九号囚犯黎明前将被处决，他向神父坦承杀了妻子与不忠的朋友，却毫无悔意，誓言来世还要追杀他们。",
    "interpretation_zh": "此歌由墨西哥词曲作者Roberto Cantoral创作（有些资料署名Cantoral兄弟），是ranchera传统中的名曲。贝兹1960年首张专辑已唱过它，1974年在这张西语专辑中重录，由Mariachi Uclatlan乐队伴奏，号角与弦乐更显墨西哥风味。叙事采用倒叙：先写囚室告解，再回溯他撞见爱人在情敌怀中、怒火酿成命案，最后行刑队列队，他仍重复不悔的誓言。告解本应带来忏悔，他却把告解当作宣战书。以现代眼光看，它歌颂的是危险的占有欲，听时宜保持距离。",
    "key_line_original": "Padre, no me arrepiento",
    "key_line_zh": "神父，我不后悔。",
    "listening_note_zh": "与1960年版对照听：这一版墨西哥乐队更饱满，听副歌誓言与结尾走向刑场的步伐感。",
    "sources": [
      "https://www.letras.com/baez-joan/362004/",
      "https://agreenmanreview.com/music-2/joan-baez-gracias-a-la-vida/",
      "https://en.wikipedia.org/wiki/Gracias_a_la_Vida_(album)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "九号囚犯将被听取告解，他在囚室里与监狱神父祈祷；黎明之前他将被处死，因为他杀了妻子和一个不忠的朋友。开场即交代死刑的时限，告解的场景因此格外紧迫。"
      },
      {
        "label_zh": "告白",
        "meaning_zh": "他在告解中直言：人是我杀的，没错；若能重生，我还会再杀他们。这不是忏悔，而是当着神父的面重申杀意，把告解仪式变成了对自己行为的再次确认。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "他对神父说自己不后悔，也不惧怕永恒；他相信天上的至高者自会审判，而他要追随那两人的脚步，到阴间去寻找他们。复仇的执念甚至超越了死亡本身。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "回溯往事：九号囚犯本是个很正派的人，那夜他满心欢喜地回到小屋，却看见爱人躺在情敌怀里，胸中怒火燃起，再也无法忍耐。命案的缘由至此交代清楚。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "号角响起，行刑队列队，他走向刑场时仍重复那段誓言：不后悔、不惧永恒、要到阴间追寻他们。歌在走向死亡的步伐中结束，没有救赎，也没有动摇。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整西班牙语歌词（Letras，琼·贝兹版）",
      "url": "https://www.letras.com/baez-joan/362004/",
      "provider": "Letras.com",
      "version": "Joan Baez",
      "language": "es",
      "notes": "已重新打开验证：页面标题为 EL PRESO NÚMERO NUEVE - Joan Baez，正文为完整西班牙语歌词，与1974年重录版段落一致。沿用1960年批次已验证链接。"
    }
  },
  "gracias-a-la-vida::Guantanamera": {
    "album": "Gracias a la Vida",
    "album_year": 1974,
    "title": "Guantanamera",
    "category": "C",
    "songwriters": [
      "Joseíto Fernández",
      "José Martí",
      "Julián Orbón"
    ],
    "language": "es",
    "theme_zh": "借关塔那摩姑娘的副歌，唱一个真诚的人愿把灵魂的诗句献出，并与大地上的穷人共命运。",
    "interpretation_zh": "旋律来自古巴歌手何塞伊托·费尔南德斯1930年代在哈瓦那电台走红的《Guajira Guantanamera》，原先歌节常随节目即兴更换。1950年代西班牙作曲家胡利安·奥尔冯把古巴独立先驱何塞·马蒂《朴素的诗句》中的段落配上这支曲调，1962年经埃克托尔·安古洛传给皮特·西格，从此成为世界知名的古巴象征。贝兹选唱三节：真诚者的自白、诗如受伤的鹿、与穷人共命运。副歌的轻快与诗句的庄重并存，正是它能被万人合唱的原因。",
    "key_line_original": "con los pobres de la tierra quiero yo mi suerte echar",
    "key_line_zh": "我要与大地上的穷人共命运。",
    "listening_note_zh": "听副歌每次回来时的人群感，与主歌独白式的诗句形成对照。",
    "sources": [
      "https://www.thecubanhistory.com/2018/05/he-always-will-be-the-king-of-the-melody-joseito-fernandez-video-el-siempre-sera-el-rey-de-la-melodia-joseito-fernandez-video/",
      "https://www.letras.com/baez-joan/362018/",
      "https://en.wikipedia.org/wiki/Gracias_a_la_Vida_(album)"
    ],
    "verse_sections": [
      {
        "label_zh": "副歌",
        "meaning_zh": "副歌反复呼唤“关塔那摩的乡下姑娘”，这是全歌最易记的部分，原是电台节目的标志性叠句，后来成为古巴的音乐名片。民间歌谣的直白，正是这一段打动人的地方。"
      },
      {
        "label_zh": "第一节",
        "meaning_zh": "说话者自称是棕榈生长之地来的真诚的人，在死之前想把灵魂深处的诗句倾吐出来。开场即交代：这首歌是遗言式的真心话。意象虽简单，情绪却被推进了一层，值得对照原文慢慢读。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他的诗被比作浅绿与深红的色彩，又像一头受伤的鹿，在山里寻找庇护。诗既鲜明脆弱，也带着伤，需要自然的怀抱。贝兹的演唱在这里放慢，让这一层意思沉下来。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他说要与大地上的穷人把命运拴在一起，山间溪流比大海更合他的心意。个人抒情到此转为立场：站在穷人一边，亲近故土的山水。短短几句，把全歌的情绪又往深处推了一步。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整西班牙语歌词（Letras.com，Joan Baez 版）",
      "url": "https://www.letras.com/baez-joan/362018/",
      "provider": "Letras.com",
      "version": "Joan Baez 版",
      "language": "es",
      "notes": "已打开验证为贝兹版完整西班牙语歌词（三节加副歌）；个别拼写有小误，不影响理解。"
    }
  },
  "gracias-a-la-vida::Te Recuerdo Amanda": {
    "album": "Gracias a la Vida",
    "album_year": 1974,
    "title": "Te Recuerdo Amanda",
    "category": "B",
    "songwriters": [
      "Víctor Jara"
    ],
    "language": "es",
    "theme_zh": "阿曼达冒雨跑向工厂，只为与曼努埃尔相见五分钟；后来曼努埃尔去了山区，再也没有回来。",
    "interpretation_zh": "维克托·哈拉是智利新歌运动的代表人物，1973年政变后被军方拘押、折磨并杀害。贝兹在政变次年唱他的歌，本身就是纪念与抗议。歌里阿曼达与工厂工人曼努埃尔只能在休息的五分钟里相见，哈拉把这五分钟写成永恒：雨水、笑容、汽笛声都成为爱情的刻度。后来曼努埃尔去了山区，五分钟内被摧毁，汽笛再响时许多人没有回来。爱情故事与政治暴力在同一句“五分钟”里相撞，是全专辑最令人心碎的一首。因此听这首歌时，工厂汽笛既是日常的时间表，也是历史暴力的回声。",
    "key_line_original": "la vida es eterna en cinco minutos",
    "key_line_zh": "生命在五分钟里成为永恒。",
    "listening_note_zh": "听汽笛意象两次出现时的情绪落差：第一次是催人回去，第二次是噩耗。",
    "sources": [
      "https://www.elijahwald.com/songblog/te-recuerdo-amanda/",
      "https://www.letras.com/baez-joan/368276/",
      "https://en.wikipedia.org/wiki/Gracias_a_la_Vida_(album)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "叙述者记得阿曼达：街道湿漉漉，她跑向曼努埃尔工作的工厂，笑容灿烂，雨落在头发上也毫不在意，因为她正要去见他。开场是纯然的欢喜。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "相见只有五分钟，但生命在这五分钟里成为永恒。汽笛催人回去工作，她走过之处却把一切照亮，这五分钟使她如花绽放。这一段与前后段落呼应，合起来才是完整的画面。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "曼努埃尔后来去了山区，他从未伤害过任何人，却在五分钟内被摧毁。先前象征永恒的五分钟，此刻变成夺走生命的短暂时间。民间歌谣的直白，正是这一段打动人的地方。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "汽笛再次响起，催人回去工作，许多人没有回来，曼努埃尔也没有。歌在名单般的陈述中结束，个人的失去被放进一代人的失去里。意象虽简单，情绪却被推进了一层，值得对照原文慢慢读。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整西班牙语歌词（Letras.com，Joan Baez 版）",
      "url": "https://www.letras.com/baez-joan/368276/",
      "provider": "Letras.com",
      "version": "Joan Baez 版",
      "language": "es",
      "notes": "已打开验证为贝兹版完整西班牙语歌词；贝兹版段落顺序与哈拉原版略有出入，以录音为准。"
    }
  },
  "gracias-a-la-vida::Dida": {
    "album": "Gracias a la Vida",
    "album_year": 1974,
    "title": "Dida",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "es",
    "theme_zh": "一首几乎无词的歌：贝兹与琼妮·米切尔用哼唱音节即兴交织，没有故事，只有声音本身。",
    "interpretation_zh": "《Dida》是贝兹自己的作品，1974年版先出现在这张西语专辑里，琼妮·米切尔已加入人声即兴；次年《Diamonds & Rust》中更明快的版本更为人熟知。全曲没有可翻译的歌词，只有“dida”一类音节与哼唱，因此本站不提供歌词外链，只给聆听入口。在一张满载哀伤与抗议的专辑中段，这首无词歌像一次呼吸：语言暂时退场，两个以嗓音著称的歌手彼此应答，提醒听者贝兹最根本的乐器就是她的声音。它也预告了次年她更流行化的方向：声音本身就是编曲的中心。",
    "key_line_original": "Dida",
    "key_line_zh": "嘀嗒（无词的吟唱音节）",
    "listening_note_zh": "分清两个声音如何交替领唱，米切尔的即兴像水纹一样绕着主旋律。",
    "sources": [
      "https://en.wikipedia.org/wiki/Gracias_a_la_Vida_(album)",
      "https://agreenmanreview.com/music-2/joan-baez-gracias-a-la-vida/",
      "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314"
    ],
    "verse_sections": [
      {
        "label_zh": "开头",
        "meaning_zh": "贝兹用无词音节唱出主题旋律，听众不需要懂任何语言，跟着旋律的起伏走即可。这是全专辑唯一不靠词义打动人的一首。贝兹的演唱在这里放慢，让这一层意思沉下来。"
      },
      {
        "label_zh": "中段",
        "meaning_zh": "琼妮·米切尔的即兴人声加入，两个声音交替、应答、缠绕，像两只鸟在空中盘旋。这里的“内容”是音色与默契本身。短短几句，把全歌的情绪又往深处推了一步。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "主题旋律回来，哼唱在轻快的律动中收束。它让听众从前面的伤痛中抬起头，也为下半张专辑的墨西哥风情作了过渡。这一段与前后段落呼应，合起来才是完整的画面。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "聆听入口（Apple Music 合辑页，兜底；本曲无词）",
      "url": "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314",
      "provider": "Apple Music",
      "version": "Joan Baez 1974年版（收于合辑）",
      "language": "es",
      "notes": "本曲为无词哼唱，不存在有意义的完整歌词页；此链接为含1974年版《Dida》的Apple Music合辑页兜底，请在合辑内找到本曲聆听，勿当作歌词链接。"
    }
  },
  "gracias-a-la-vida::Cucurrucucú Paloma": {
    "album": "Gracias a la Vida",
    "album_year": 1974,
    "title": "Cucurrucucú Paloma",
    "category": "C",
    "songwriters": [
      "Tomás Méndez"
    ],
    "language": "es",
    "theme_zh": "一个男人为爱夜夜哭泣、借酒消愁，死后化作悲伤的鸽子，清晨飞回空屋呼唤爱人。",
    "interpretation_zh": "墨西哥词曲作者托马斯·门德斯1954年写下这首华潘戈风格的歌，标题模仿哀鸽的叫声。歌词以“人们说”“人们发誓”的民间传说口吻讲述相思病：男人不吃不睡、只哭只喝，连上天都被他的哭声震动；死后他的灵魂变成鸽子，仍在等那个不幸的女子回来。贝兹这一版由墨西哥乐队伴奏，哭腔式的“ay”与鸽鸣副歌交替，把夸张的悲情唱得既戏剧化又真挚，是她墨西哥血统最直接的流露之一。夸张的悲情经她清澈的嗓音过滤，反而显出民间歌谣的真诚。",
    "key_line_original": "cucurrucucú, paloma, ya no llores",
    "key_line_zh": "咕咕咕，鸽子，别再哭了。",
    "listening_note_zh": "听副歌鸽鸣拟声与主歌叙事的切换，以及乐队小号式的烘托。",
    "sources": [
      "http://en.wikipedia.org/wiki/Cucurrucucú_paloma",
      "https://www.letras.com/baez-joan/361997/",
      "https://agreenmanreview.com/music-2/joan-baez-gracias-a-la-vida/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "人们说他夜里只顾哭泣，不吃东西、只顾喝酒；人们发誓连上天听见他的哭声都为之震动。他为她受尽折磨，临死还在呼唤她。民间歌谣的直白，正是这一段打动人的地方。"
      },
      {
        "label_zh": "副歌一",
        "meaning_zh": "一连串“ay”的哭唱之后点明：他死于无可救药的激情。拟声的哭喊代替了叙述，把相思病推到极致。意象虽简单，情绪却被推进了一层，值得对照原文慢慢读。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "一只悲伤的鸽子清晨飞来空荡荡的小屋歌唱，屋门敞开。人们发誓那鸽子正是他的灵魂，还在等那个不幸的女子归来。贝兹的演唱在这里放慢，让这一层意思沉下来。"
      },
      {
        "label_zh": "副歌二",
        "meaning_zh": "鸽鸣般的呼唤劝鸽子不要哭，并感叹石头永远不懂爱情。无情之物与痴情之魂对照，歌在鸽鸣中渐渐远去。短短几句，把全歌的情绪又往深处推了一步。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整西班牙语歌词（Letras.com，Joan Baez 版）",
      "url": "https://www.letras.com/baez-joan/361997/",
      "provider": "Letras.com",
      "version": "Joan Baez 版",
      "language": "es",
      "notes": "已打开验证为贝兹版完整西班牙语歌词；页面重音符号多有省略。"
    }
  },
  "gracias-a-la-vida::Paso Río": {
    "album": "Gracias a la Vida",
    "album_year": 1974,
    "title": "Paso Río",
    "category": "D",
    "songwriters": [
      "Traditional"
    ],
    "language": "es",
    "theme_zh": "短短数句田园小调：总在河边泉边遇见她洗去脸上的颜色，又警告泉水已被她的眼睛毒化。",
    "interpretation_zh": "这是全专辑最短的一首，不足一分钟，标注为传统歌曲，确切来源与流传路径不详，网上能查到的也多是贝兹这一版的转录。歌词只有寥寥数句，意象却很奇特：说话者渡河、过泉，总遇见女子在洗脸，脸上的颜色被水带走；接着他警告不要喝泉水，因为她的“青蛙眼睛”已把水毒化。赞美与戏谑、迷恋与戒备混在一起，像一句民间情话的碎片。贝兹近乎清唱地把它放在两首长歌之间，如田野间的一声招呼。这种碎片感正是民谣的魅力：来历不明，意象却在耳边停留很久。",
    "key_line_original": "si vas a la fuente, no bebas el agua",
    "key_line_zh": "如果你去泉边，不要喝那里的水。",
    "listening_note_zh": "全曲不足一分钟，留意它作为间奏的轻盈，以及结尾意象的突然转折。",
    "sources": [
      "https://www.letras.com/baez-joan/363223/",
      "https://agreenmanreview.com/music-2/joan-baez-gracias-a-la-vida/",
      "https://en.wikipedia.org/wiki/Gracias_a_la_Vida_(album)"
    ],
    "verse_sections": [
      {
        "label_zh": "开头",
        "meaning_zh": "说话者渡过河流、走过泉水，总遇见她在那里洗去脸上的颜色，水把颜色一点点带走。画面是清晨水边的偶遇，带着田园歌谣的象征意味。这一段与前后段落呼应，合起来才是完整的画面。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "他转而警告：去泉边也不要喝水，因为她的眼睛已把泉水毒化。迷恋被说成毒性，赞美与玩笑在一句里完成，歌也戛然而止。民间歌谣的直白，正是这一段打动人的地方。"
      },
      {
        "label_zh": "说明",
        "meaning_zh": "此歌来源不详、版本极少，以上大意仅据贝兹录音的转录文本；“青蛙眼睛”等措辞在不同转录中可能有出入，不宜过度解读。意象虽简单，情绪却被推进了一层，值得对照原文慢慢读。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整西班牙语歌词（Letras.com，Joan Baez 版）",
      "url": "https://www.letras.com/baez-joan/363223/",
      "provider": "Letras.com",
      "version": "Joan Baez 版",
      "language": "es",
      "notes": "已打开验证为贝兹版西班牙语歌词（全曲仅数句）；传统来源不详，页面转录可能与演唱有细微出入。"
    }
  },
  "gracias-a-la-vida::El Rossinyol": {
    "album": "Gracias a la Vida",
    "album_year": 1974,
    "title": "El Rossinyol",
    "category": "A",
    "songwriters": [
      "Traditional Catalan"
    ],
    "language": "ca",
    "theme_zh": "被父亲嫁给牧人的女子托飞往法国的夜莺向母亲问好，却对父亲心怀怨意，愿以吻与拥抱酬谢信使。",
    "interpretation_zh": "这是全专辑唯一一首加泰罗尼亚语歌，传统民谣，讲述一个被父亲许配给牧人的女子：她要看守羊群、弄丢了铃铛，只能托能飞越边境的夜莺带话给母亲。夜莺象征自由与故乡，女子对母亲的思念与对父亲的怨意形成对照，结尾以吻和拥抱作报酬，又添了民间歌谣的俏皮。此歌版本众多，节次与措辞不一；贝兹选唱的段落与加泰罗尼亚歌本中流传的文本基本一致。佛朗哥时期加泰罗尼亚语曾受压制，1974年唱它本身也有分量。本站为它提供完整中文翻译，读者可逐行对照加泰罗尼亚原文。",
    "key_line_original": "encomana'm a la mare, rossinyol",
    "key_line_zh": "请替我向母亲问好，夜莺。",
    "listening_note_zh": "听每节末尾“d'un vol”（一飞而去）的收束，夜莺的飞行感就在那里。",
    "sources": [
      "https://www.catorze.cat/acords/el-rossinyol-acords_1232282_102.html",
      "http://scripta-dialectologia.ub.edu/textos/rossinyol-que-vas-a-franca/",
      "https://www.letras.com/baez-joan/362005/"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "加泰罗尼亚传统民谣，讲述被父亲嫁给牧人的女子托夜莺向母亲带话。文本属公有领域传统歌谣；版本众多，早期方言文本（如巴塞罗那大学Scripta所收）与今日通行文本在节次、措辞上均有差异，有的版本还有讨还山羊、奶酪作报酬等段落。",
      "verse_selection_note_zh": "以下按贝兹演唱所选段落翻译，原文据加泰罗尼亚歌本Catorze所载通行文本，并与贝兹版转录核对一致；不声称这是唯一版本，贝兹是否增删个别词句以录音为准。boscatge指小树林、林荫地；esquellada指羊群颈铃之声，此处译作铃铛。",
      "source_url": "https://www.catorze.cat/acords/el-rossinyol-acords_1232282_102.html",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Rossinyol, que vas a França, rossinyol,",
              "zh": "夜莺啊，你要飞往法国，夜莺，"
            },
            {
              "original": "encomana'm a la mare, rossinyol,",
              "zh": "请替我向母亲问好，夜莺，"
            },
            {
              "original": "d'un bell boscatge, rossinyol, d'un vol.",
              "zh": "从一片美丽的树林里，夜莺，一飞而去。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Encomana'm a la mare, rossinyol,",
              "zh": "请替我向母亲问好，夜莺，"
            },
            {
              "original": "i a mon pare, no pas gaire, rossinyol,",
              "zh": "至于我父亲，就不必太惦记了，夜莺，"
            },
            {
              "original": "d'un bell boscatge, rossinyol, d'un vol.",
              "zh": "从一片美丽的树林里，夜莺，一飞而去。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Perquè m'ha mal maridada, rossinyol,",
              "zh": "因为他把我嫁得不好，夜莺，"
            },
            {
              "original": "a un pastor me n'ha dada, rossinyol,",
              "zh": "把我许给了一个牧人，夜莺，"
            },
            {
              "original": "d'un bell boscatge, rossinyol, d'un vol.",
              "zh": "从一片美丽的树林里，夜莺，一飞而去。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "Que em fa guardar la ramada, rossinyol,",
              "zh": "他让我去看守羊群，夜莺，"
            },
            {
              "original": "he perduda l'esquellada, rossinyol,",
              "zh": "我把羊群的铃铛弄丢了，夜莺，"
            },
            {
              "original": "d'un bell boscatge, rossinyol, d'un vol.",
              "zh": "从一片美丽的树林里，夜莺，一飞而去。"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "Jo t'he de donar per paga, rossinyol,",
              "zh": "我该付你报酬，夜莺，"
            },
            {
              "original": "un petó i una abraçada, rossinyol,",
              "zh": "一个吻和一个拥抱，夜莺，"
            },
            {
              "original": "d'un bell boscatge, rossinyol, d'un vol.",
              "zh": "从一片美丽的树林里，夜莺，一飞而去。"
            }
          ]
        },
        {
          "heading_zh": "结尾（重唱第一节）",
          "lines": [
            {
              "original": "Rossinyol, que vas a França, rossinyol,",
              "zh": "夜莺啊，你要飞往法国，夜莺，"
            },
            {
              "original": "encomana'm a la mare, rossinyol,",
              "zh": "请替我向母亲问好，夜莺，"
            },
            {
              "original": "d'un bell boscatge, rossinyol, d'un vol.",
              "zh": "从一片美丽的树林里，夜莺，一飞而去。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "gracias-a-la-vida::De Colores": {
    "album": "Gracias a la Vida",
    "album_year": 1974,
    "title": "De Colores",
    "category": "D",
    "songwriters": [
      "Traditional Spanish"
    ],
    "language": "es",
    "theme_zh": "以缤纷色彩歌唱春天的田野、远来的小鸟、彩虹与农家禽鸟的叫声，并说因此喜爱多彩的伟大爱情。",
    "interpretation_zh": "这首西班牙传统歌曲来源年代不详，20世纪经天主教“基督徒进修运动”（Cursillo）传遍西班牙语世界，后来又成为美国农场工人工会游行时爱唱的歌，色彩也因此被赋予尊严与多元的含义。贝兹选唱两节：春日田野、小鸟与彩虹一节，公鸡、母鸡、小鸡拟声一节；其他版本还有晨光、钻石乃至不同肤色人群等段落，她没有唱。旋律明快如儿歌，放在专辑后段，是哀伤之后难得的明亮，也呼应她与墨西哥裔农场工人的长期连结。在满是哀伤的专辑里，它的明亮不是逃避，而是生活仍在继续的证明。",
    "key_line_original": "los grandes amores de muchos colores me gustan a mí",
    "key_line_zh": "我喜爱多彩的伟大爱情。",
    "listening_note_zh": "听禽鸟拟声段的俏皮，以及副歌句每次回来时的上扬。",
    "sources": [
      "https://www.letras.com/baez-joan/362000/",
      "https://www.language-passage.com/es/blog/de-colores-lyrics-meaning-history",
      "https://en.wikipedia.org/wiki/Gracias_a_la_Vida_(album)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "春天的田野披上缤纷色彩，远方飞来的小鸟也是彩色的，彩虹在天上闪耀。自然界的一切都被“颜色”一词串联起来，喜悦层层累积。贝兹的演唱在这里放慢，让这一层意思沉下来。"
      },
      {
        "label_zh": "副歌句",
        "meaning_zh": "正因如此，她说自己喜爱多彩的伟大爱情。色彩从自然意象转为情感与价值的象征：爱不该是单一颜色的。短短几句，把全歌的情绪又往深处推了一步。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "公鸡、母鸡与小鸡轮流以拟声鸣叫，农家清晨的声响被编进歌里。这一节近乎儿歌，贝兹唱得轻快，与前面的沉重形成对照。这一段与前后段落呼应，合起来才是完整的画面。"
      },
      {
        "label_zh": "说明",
        "meaning_zh": "此歌版本众多，另有晨光、钻石、人群肤色等段落流传；贝兹版只唱以上两节，大意以她的录音为准，不把其他版本的段落算进来。民间歌谣的直白，正是这一段打动人的地方。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整西班牙语歌词（Letras.com，Joan Baez 版）",
      "url": "https://www.letras.com/baez-joan/362000/",
      "provider": "Letras.com",
      "version": "Joan Baez 版",
      "language": "es",
      "notes": "已打开验证为贝兹版西班牙语歌词（两节）；其他版本段落更多，外链对应贝兹所选文本。"
    }
  },
  "gracias-a-la-vida::Las Madres Cansadas": {
    "album": "Gracias a la Vida",
    "album_year": 1974,
    "title": "Las Madres Cansadas",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "es",
    "theme_zh": "疲惫的母亲终将安息，农民、工人也将放下重担，士兵烧掉军装，将军被自己的部队遗忘。",
    "interpretation_zh": "这是贝兹自己写的歌，英文版《All the Weary Mothers of the Earth》先出现在1972年专辑《Come from the Shadows》，1974年她把它译成西班牙语重唱。四节分别写母亲、农民、工人与士兵：母亲的孩子由众人抱着安睡，农民额头沾上商人悔恨的泪，工人唱起不再贫穷、不再为奴的歌，士兵离开岗哨、烧掉军装，将军发现部队已把他遗忘。它是贝兹和平主义最完整的宣言之一；西班牙佛朗哥末期的首版唱片中，这首与《No Nos Moverán》曾被审查删去。",
    "key_line_original": "cada madre agobiada ya descansará",
    "key_line_zh": "每一位疲惫的母亲都将得到安息。",
    "listening_note_zh": "听四节如何从家庭扩大到整个世界，结尾“世人终将安息”的收束。",
    "sources": [
      "https://www.letras.com/baez-joan/362939/",
      "https://agreenmanreview.com/music-2/joan-baez-gracias-a-la-vida/",
      "https://es.wikipedia.org/wiki/Gracias_a_la_vida_(%C3%A1lbum_de_Joan_Baez)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·母亲",
        "meaning_zh": "每一位被压得喘不过气的母亲终将安息，众人抱着她的孩子，当夕阳落在田野上，以爱与音乐陪伴她们。安息不是死亡，而是有人分担。意象虽简单，情绪却被推进了一层，值得对照原文慢慢读。"
      },
      {
        "label_zh": "第二节·农民",
        "meaning_zh": "赶着拖拉机与犁的农民，额头将感到一种陌生的清凉，那是商人们悔恨的泪水。剥削者落泪，耕作者才得以安息，因果写得很直白。贝兹的演唱在这里放慢，让这一层意思沉下来。"
      },
      {
        "label_zh": "第三节·工人",
        "meaning_zh": "受苦的劳动者将再次唱起响亮的圣歌：我们不再是穷人，不再活在奴役中。这一节把安息换成歌唱，尊严以合唱的形式回来。短短几句，把全歌的情绪又往深处推了一步。"
      },
      {
        "label_zh": "第四节·士兵",
        "meaning_zh": "士兵将离开岗哨，在战壕里烧掉军装；将军啊，你忠诚的部队已经把你遗忘，世人终将安息。和平的画面以军队的自我解散收尾。这一段与前后段落呼应，合起来才是完整的画面。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整西班牙语歌词（Letras.com，Joan Baez 版）",
      "url": "https://www.letras.com/baez-joan/362939/",
      "provider": "Letras.com",
      "version": "Joan Baez 版",
      "language": "es",
      "notes": "已打开验证为贝兹版完整西班牙语歌词。"
    }
  },
  "gracias-a-la-vida::No Nos Moverán": {
    "album": "Gracias a la Vida",
    "album_year": 1974,
    "title": "No Nos Moverán",
    "category": "D",
    "songwriters": [
      "Traditional spiritual",
      "Pablo Neruda (recited poem)"
    ],
    "language": "es",
    "theme_zh": "先朗诵聂鲁达“与我一同重生吧，兄弟”，再唱“他们动摇不了我们”：团结在斗争与罢工中，如河边坚固的树。",
    "interpretation_zh": "旋律源自美国黑人灵歌《I Shall Not Be Moved》，经劳工与民权运动成为《We Shall Not Be Moved》，1960年代传入西班牙反佛朗哥的学生运动，又流传到智利。贝兹版的独特之处是开头长长的朗诵：她念聂鲁达《马丘比丘之巅》中的段落，呼唤死者与她一同重生、借她的口说话，在1973年政变与哈拉遇害的背景下，这段朗诵几乎是为智利亡者而念。随后合唱进入，个人哀悼转为集体誓言。西班牙首版中此曲曾被审查删去。",
    "key_line_original": "como un árbol firme junto al río, no nos moverán",
    "key_line_zh": "如河边坚固的树，他们动摇不了我们。",
    "listening_note_zh": "先听朗诵部分背景里隐隐的旋律，再听合唱如何涌入，哀悼转为誓言。",
    "sources": [
      "https://faculty.trinity.edu/dspener/no-nos-moveran/ch6_en.html",
      "https://www.letras.com/baez-joan/363069/",
      "https://es.wikipedia.org/wiki/Gracias_a_la_vida_(%C3%A1lbum_de_Joan_Baez)"
    ],
    "verse_sections": [
      {
        "label_zh": "朗诵·聂鲁达诗（上）",
        "meaning_zh": "她呼唤兄弟与她一同重生，从散布的痛苦深处伸出手来；死者不会从岩石深处、地下时光中回来，坚硬的嗓音与被刺穿的眼睛也不会回来。先承认失去不可挽回。"
      },
      {
        "label_zh": "朗诵·聂鲁达诗（下）",
        "meaning_zh": "她说自己来为死者的嘴说话，请沉默的嘴唇聚集起来整夜诉说，把藏起的刀磨利、放到她胸前与手中；请给她沉默、水与希望，给她斗争、铁与火山，借她的血管与嘴说话。"
      },
      {
        "label_zh": "合唱·副歌",
        "meaning_zh": "合唱唱道：不，他们动摇不了我们，如河边坚固的树。灵歌的意象在此成为抵抗的姿态，扎根而非逃离。民间歌谣的直白，正是这一段打动人的地方。"
      },
      {
        "label_zh": "合唱·团结",
        "meaning_zh": "团结在斗争中，他们动摇不了我们；团结在罢工中，他们动摇不了我们。两个场景把誓言落到具体的集体行动上，歌在反复中结束。意象虽简单，情绪却被推进了一层，值得对照原文慢慢读。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整西班牙语歌词（Letras.com，Joan Baez 版）",
      "url": "https://www.letras.com/baez-joan/363069/",
      "provider": "Letras.com",
      "version": "Joan Baez 版",
      "language": "es",
      "notes": "已打开验证为贝兹版完整西班牙语文本，含聂鲁达朗诵段与合唱段。"
    }
  },
  "gracias-a-la-vida::Esquinazo Del Guerrillero": {
    "album": "Gracias a la Vida",
    "album_year": 1974,
    "title": "Esquinazo Del Guerrillero",
    "category": "C",
    "songwriters": [
      "Rolando Alarcón",
      "Fernando Alegría"
    ],
    "language": "es",
    "theme_zh": "游击队员凌晨五点打了胜仗归来，在街角为爱人唱小夜曲，黎明与枪声同时逼近。",
    "interpretation_zh": "词作者费尔南多·阿莱格里亚、曲作者罗兰多·阿拉尔孔都是智利新歌运动人物，此歌1970年前后已在智利流传。“Esquinazo”是智利民间在街角为心上人唱小夜曲的传统，歌里游击队员把情歌与战斗写在一起：凌晨五点、刚赢了一场仗、太阳带伤升起，他来敲爱人的门；鸽子、花朵、晨星都是情话的意象，结尾却传来武器的声响与枪声，云雀被风抱着飞。贝兹以它为专辑收尾，浪漫与危险同在，正是1974年智利的写照。此歌后来在阿根廷军政府时期被列入禁播名单。",
    "key_line_original": "ábreme la puerta, mi alma",
    "key_line_zh": "为我开门吧，我的灵魂。",
    "listening_note_zh": "听结尾枪声意象出现时旋律是否仍保持小夜曲的温柔，张力正在于此。",
    "sources": [
      "https://www.letras.com/baez-joan/362008/",
      "https://scielo.cl/scielo.php?pid=S0716-27902019000200185&script=sci_arttext&tlng=pt",
      "https://en.wikipedia.org/wiki/Gracias_a_la_Vida_(album)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "凌晨五点将至，他请爱人为他开门，因为他刚赢了一场战斗；太阳带伤升起，他在黎明中寻找她，请她把胸怀给他，如鸽子般依偎。贝兹的演唱在这里放慢，让这一层意思沉下来。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他请她不要忘记：花若不向主人开放，就会在黎明中熄灭；街角的锋芒处，她如枕边的晨星，他愿把鸽子般的她抱在怀里。情话里仍带着战场的锋利。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "她在他怀中，黎明正拨弦而来，却传来武器的声响与枪声。他请她听他的心意：云雀不是徒然飞翔，因为风把她抱在怀里。歌在爱与危险未分胜负时结束。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整西班牙语歌词（Letras.com，Joan Baez 版）",
      "url": "https://www.letras.com/baez-joan/362008/",
      "provider": "Letras.com",
      "version": "Joan Baez 版",
      "language": "es",
      "notes": "已打开验证为贝兹版完整西班牙语歌词；个别重音与标点与通行文本略有出入。"
    }
  },
  "gulf-winds::Sweeter for Me": {
    "album": "Gulf Winds",
    "album_year": 1976,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "开场曲是贝兹自己弹钢琴的抒情歌，后来被收入A&M时期的精选集，是本碟流传最广的一首。歌中人深夜守着床边的红色电话，若不是楼上睡着孩子，她早已搭午夜航班去洛杉矶找他。她反复说对方为她受的苦比任何人都甜——这句副歌把感激与愧疚拧在一起。对方有妻子，她甚至想过怀上他的孩子、问儿子介不介意多一个弟妹。歌曲对象的身份没有可靠来源证实，本站不指认具体人物；可以确定的是，它写的是1970年代中期贝兹作为单亲母亲、与一个无法真正属于她的人之间的感情。结尾她请对方在她死后骑白马把骨灰撒向风沙与大海，回到她歌声开始的地方。",
    "key_line_original": "You suffered sweeter for me",
    "key_line_zh": "你为我受的苦，是最甜的。",
    "language": "en",
    "listening_note_zh": "听贝兹自己的钢琴琶音如何托着副歌，最后一节的骨灰意象让情歌突然变成遗嘱。",
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 合辑页，兜底）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为合辑页兜底，请在合辑内点开本曲查看歌词。",
      "provider": "Apple Music",
      "url": "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314",
      "version": "Joan Baez 版（收于 The Complete A&M Recordings）"
    },
    "songwriters": [
      "Joan Baez"
    ],
    "sources": [
      "http://en.wikipedia.org/wiki/Gulf_Winds",
      "https://www.qobuz.com/no-en/album/diamonds-rust-joan-baez/j560qkx6cjonb",
      "https://www.richardhess.com/joan/joan200.htm"
    ],
    "theme_zh": "等一个有妇之夫的电话：她有年幼的儿子、他有妻子，爱意与不可能的生活并存，最后只求死后把骨灰撒向山海。",
    "title": "Sweeter for Me",
    "verse_sections": [
      {
        "label_zh": "第一节·等电话",
        "meaning_zh": "深夜她独自躺着，床边的红色电话几乎写着他的名字，她等他的电话打进来。若不是楼上睡着年幼的孩子，她此刻已经在午夜飞往洛杉矶的飞机上了。母亲的身份与恋人的冲动，在开场就彼此拉扯。"
      },
      {
        "label_zh": "第二节·不可能的生活",
        "meaning_zh": "她鼓起勇气望向未来：多年以后他是否仍有妻子，两人能否真正过上一种生活？她甚至想过怀上他的孩子，还认真问过儿子介不介意多一个弟妹。幻想越具体，越显出这段关系没有安放之处。"
      },
      {
        "label_zh": "第三节·雾与沉默",
        "meaning_zh": "雾再次漫向大海，树木褪色、云停在风吹过的地方。她害怕夜晚来临，怕自己变成不了他想要的样子；他沉默着退开、披上伪装，而她熟悉的民谣情节一一成真，爱在变老、变冷。"
      },
      {
        "label_zh": "结尾·骨灰之约",
        "meaning_zh": "她只求他一件事：若她今天死去，请把她带到山与海相遇的暴风雨之地，骑白马登上山脊，把骨灰撒向风与沙——撒回她的歌声开始的地方。副歌最后一次响起，感激成了告别。"
      }
    ]
  },
  "gulf-winds::Seabirds": {
    "album": "Gulf Winds",
    "album_year": 1976,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "这首歌正对应封套内页所说的创作方式：在酒吧里把“无意识的溪流”涂在记事本上。她自嘲从没在醉时写过歌、这次也许会很了不起；旁边一对陌生男女在说真话与谎话，不知道她已经“疯了”似的在涂写。副歌的海鸟在风中挣扎、倾倒、重新平衡，像她在名声、政治期待与私人疲惫之间的姿态。有乐评形容它节奏如不安的塔兰泰拉舞曲、歌词意象层层叠压，与切分节奏相配。后段出现四只鹈鹕，其中一只带着“上帝的气息”飞去换取纷争的终结——玩笑与祈祷在同一首歌里，结尾仍回到那只海鸟。",
    "key_line_original": "the seabird struggles in the wind",
    "key_line_zh": "海鸟在风中挣扎。",
    "language": "en",
    "listening_note_zh": "听切分节奏与副歌短句如何制造倾斜感，鹈鹕一节的异想天开是全歌的转折。",
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 合辑页，兜底）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为合辑页兜底，请在合辑内点开本曲查看歌词。",
      "provider": "Apple Music",
      "url": "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314",
      "version": "Joan Baez 版（收于 The Complete A&M Recordings）"
    },
    "songwriters": [
      "Joan Baez"
    ],
    "sources": [
      "http://en.wikipedia.org/wiki/Gulf_Winds",
      "https://en.debaser.it/joan-baez/gulf-winds/review"
    ],
    "theme_zh": "在俯瞰太平洋的酒吧里即兴涂写：海鸟在风中挣扎、倾斜又恢复平衡，是歌者自我的写照。",
    "title": "Seabirds",
    "verse_sections": [
      {
        "label_zh": "第一节·酒吧涂写",
        "meaning_zh": "她说别担心她的政治立场，那自有其然；她休息够了才工作得好，而此刻她在俯瞰太平洋的酒吧里。她从没在醉时写过歌，半开玩笑地说这一次也许会很了不起。海鸟的副歌随即出现。"
      },
      {
        "label_zh": "第二节·旁座的陌生人",
        "meaning_zh": "邻座女子凝视着陌生男子，男子说着真话与谎话；她觉得他其实不错、相貌诚实，只是他不知道她正像发了疯一样在记事本上涂写。旁观者与被旁观者在这里互换了位置。"
      },
      {
        "label_zh": "第三节·厌倦与大海",
        "meaning_zh": "她沉浸在夜晚的杰作里、完全内向，觉得从这里可以凝视永恒，独处也不觉被抛弃。她厌倦有趣的面孔、无趣的又令她落泪，拒绝以星座换取廉价的亲密；大海丰饶，挚爱之物随日出色彩飘进怀里。"
      },
      {
        "label_zh": "结尾·鹈鹕",
        "meaning_zh": "四只大鹈鹕飞过，房间安静下来；她说其中一只喙里藏着上帝的气息、生命的秘密，正带去给伊朗国王，换取纷争的终结。异想之后副歌再起，海鸟仍在风中倾斜、恢复平衡。"
      }
    ]
  },
  "gulf-winds::Caruso": {
    "album": "Gulf Winds",
    "album_year": 1976,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "卡鲁索（Enrico Caruso，1873–1921）是意大利歌剧男高音，唱片工业早期的巨星。歌里说朋友给她一盘从世纪之交的老唱片转录的磁带，在大提琴、竖琴与柔音号之间，那个声音如蜂鸟心脏般精确，是“帝王蝶之王”、一度统治艺术世界的人。她坦言自己仿佛一直睡着，直到听见卡鲁索。副歌请求把无穷带回家、再拥抱一次，无论它化作田野的百合还是巅峰期的卡鲁索。最动人的是分寸感：她说他的嗓音奇迹只是次要的，真正让她有点害怕的是帝王蝶的灵魂——伟大艺术背后那种脆弱而不可捉摸的东西。结尾她提醒自己别在玫瑰床上找丁香，眼前的奇迹已经足够。",
    "key_line_original": "Bring infinity home",
    "key_line_zh": "把无穷带回家。",
    "language": "en",
    "listening_note_zh": "听她如何用民谣歌手的嗓音向歌剧巨星致敬，副歌的祈求一次比一次虔诚。",
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Joan Baez 版）",
      "language": "en",
      "notes": "已打开验证，页面标题、演唱者与歌词对应无误。",
      "provider": "Shazam",
      "url": "https://www.shazam.com/song/1425152719/caruso",
      "version": "Joan Baez 版"
    },
    "songwriters": [
      "Joan Baez"
    ],
    "sources": [
      "https://www.shazam.com/song/1425152719/caruso",
      "http://en.wikipedia.org/wiki/Gulf_Winds"
    ],
    "theme_zh": "听见伟大男高音恩里科·卡鲁索的老录音后，她想把“无穷”带回家——以田野的百合或巅峰期的卡鲁索为形。",
    "title": "Caruso",
    "verse_sections": [
      {
        "label_zh": "第一节·奇迹",
        "meaning_zh": "无穷令她战栗，冰岛的海水也能；但在铁锈里找到钻石，与在洗碗盆里找到水钻，终究不同。奇迹总让她倾倒，她觉得自己一直睡着，直到听见伟大卡鲁索的声音。副歌的祈求由此开始。"
      },
      {
        "label_zh": "第二节·老磁带",
        "meaning_zh": "朋友给她一盘磁带，是从一张世纪之交的老唱片转录的，唱片原先装在标着“杂项”的套子里。在大提琴、竖琴与柔音号之间，那个声音精确如蜂鸟的心脏，是帝王蝶的君主、一度统治艺术世界的人。"
      },
      {
        "label_zh": "第三节·帝王蝶的灵魂",
        "meaning_zh": "她说众王之王是恩里科，他的胸腔能抵得上一百个在帐篷布道会上放声歌唱的浸信会信徒。但她随即收住：嗓音的奇迹只是次要的，真正令她有点害怕的，是帝王蝶的灵魂。"
      },
      {
        "label_zh": "结尾·玫瑰床上",
        "meaning_zh": "也许他只是一辆载具，把人送往大写的“真理”之丘，那真理还在神秘主义者的摊位上兜售。西边的天空已经展露太多奇迹，何必躺在玫瑰床上还去寻找丁香？副歌最后一次祈求拥抱无穷。"
      }
    ]
  },
  "gulf-winds::Still Waters at Night": {
    "album": "Gulf Winds",
    "album_year": 1976,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "贝兹在自传中写道，萨拉（鲍勃·迪伦的妻子）害怕站在静止的水面之上的桥上，她觉得这恐惧比自己的更富诗意，于是为她写了这首歌。歌中的“你”在最深的黑暗里升起，白如桦树皮或冬日的苍狼，低头望着夜里的静水发抖；桥那头有个声音请她轻轻走来。恐惧并非没有道理——没有保护，只有翡翠花环与月光下远处小船的倒影，魔鬼也许会趁机而入。结尾的安慰是舞蹈：跳一支小舞，夜伤不了你，水不会沉默；船上满是鲜亮的围巾与野性的帽子，流浪者的歌正是为她而唱，打碎了静水的寂静。末句的“流浪者”很容易让人想到迪伦本人。",
    "key_line_original": "Still waters at night",
    "key_line_zh": "夜里的静水。",
    "language": "en",
    "listening_note_zh": "这是全碟最短、最像摇篮曲的一首，听华尔兹节奏如何把恐惧一步步哄睡。",
    "lyrics_link": {
      "label": "完整英文歌词（SoundHound，Joan Baez 版）",
      "language": "en",
      "notes": "已打开验证，页面标题、演唱者、词曲作者与版权标注对应无误；未找到Shazam/Apple单曲/Musixmatch/Genius页，故用此授权歌词页。",
      "provider": "SoundHound",
      "url": "https://music.soundhound.com/?t=100467595753259957",
      "version": "Joan Baez 版"
    },
    "songwriters": [
      "Joan Baez"
    ],
    "sources": [
      "https://bob-dylan.org.uk/archives/20341",
      "https://music.soundhound.com/?t=100467595753259957",
      "http://en.wikipedia.org/wiki/Gulf_Winds"
    ],
    "theme_zh": "为萨拉·迪伦写的夜曲：她害怕桥下静止的水，歌者请她轻轻走过、跳一支小舞，夜与水便伤不了她。",
    "title": "Still Waters at Night",
    "verse_sections": [
      {
        "label_zh": "第一节·静水与苍白的身影",
        "meaning_zh": "夜里的静水沉在最深的黑暗中，她却苍白地升起，白如桦树皮，或冬日里一匹苍白的狼。她低头望着静水，浑身发抖。恐惧的对象不是汹涌，而是纹丝不动的水面。"
      },
      {
        "label_zh": "第二节·桥上的声音",
        "meaning_zh": "她的眼睛黑如她所害怕的黑暗；不远处有一座桥，传来一个听得见的声音，请她轻轻地走过来、低头看。邀请温柔而具体：不是叫她别怕，而是陪她走近所怕之物。"
      },
      {
        "label_zh": "第三节·没有保护",
        "meaning_zh": "歌者承认她有理由害怕，这里没有保护，只有一串翡翠花环、月光下远处小船的倒影，魔鬼也许正等着机会。安慰没有否认危险，反而先把危险说清楚。"
      },
      {
        "label_zh": "结尾·一支小舞",
        "meaning_zh": "她请对方为她跳一支小舞：这样夜伤不了她，水不会沉默，翡翠不会离弃她。船上满是鲜亮围巾与野性帽子，流浪者的歌正是为她而唱，已经打碎了夜里静水的寂静。"
      }
    ]
  },
  "gulf-winds::Kingdom of Childhood": {
    "album": "Gulf Winds",
    "album_year": 1976,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "这是第一面的收尾长歌，与标题曲一起构成专辑的童年主题，但角度不同：标题曲是具体的家庭回忆，这首更像寓言与哲思。她从航行七海的船唱起——那船终于让她跪下；岩石上的人天真无知，不知潮水将至、死亡如维京人般骑潮而来。金色王子、白马、哈姆雷特的“命运的矢石”、沉默的大天使、黎明林中的自己，意象层层叠加，每节都回到同一副歌：幸福是暂时的，像闪亮的水晶到来、像融雪离去，少年少女们啊，童年的王国正在消逝。结尾她说近旁还有另一个王国，要趁它消失前赶快行动——哀悼之后仍有催促。没有可靠来源说它写给某个具体人物，本站按歌词本身解读。",
    "key_line_original": "Happiness is temporary",
    "key_line_zh": "幸福是暂时的。",
    "language": "en",
    "listening_note_zh": "听副歌四次回来时情绪的微妙变化，长歌的耐心本身就是主题的一部分。",
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 合辑页，兜底）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为合辑页兜底，请在合辑内点开本曲查看歌词。",
      "provider": "Apple Music",
      "url": "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314",
      "version": "Joan Baez 版（收于 The Complete A&M Recordings）"
    },
    "songwriters": [
      "Joan Baez"
    ],
    "sources": [
      "http://en.wikipedia.org/wiki/Gulf_Winds",
      "https://en.debaser.it/joan-baez/gulf-winds/review",
      "https://sonichits.com/video/Joan_Baez/Kingdom_Of_Childhood"
    ],
    "theme_zh": "近八分钟的长歌：幸福如水晶般到来、如融雪般离去，童年的王国正在消逝，而她选择忍耐并继续歌唱。",
    "title": "Kingdom of Childhood",
    "verse_sections": [
      {
        "label_zh": "开头·船与潮水",
        "meaning_zh": "航行七海的船终于让她跪下，这并非她所愿。岩石上的人天真无知，不知道潮水正在涨来，死亡如维京人般骑着潮水。她也想着从未吻过的金色王子，他今夜也许会死；可与他同骑，生命便被永远笼罩。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "幸福是暂时的，她说，相信我，我知道。它能像闪亮的水晶一样到来，又像融化的雪一样离去。她招呼少年少女们：童年的王国正在消逝。副歌在全歌反复出现，像一句必须学会的判词。"
      },
      {
        "label_zh": "中间段·哈姆雷特与大天使",
        "meaning_zh": "她说这些年自己足够坚韧，否则早已随眼泪沉入脚下的土地；她想忍受哈姆雷特所说的命运矢石，可哈姆雷特被骄傲与悲伤压垮、没有忍耐到底。她又质问沉默旁观的大天使，为何有选择却不发声。"
      },
      {
        "label_zh": "后段·黎明的林中",
        "meaning_zh": "黎明时她在林中，夜里的蜡烛还亮着，空谷传来钟声。她说自己也值等重的黄金，只是与卖鱼人一样老了；不幸曾把她唤醒、倒给她破杯中的残渣，她要把不幸推开，等日出与嘲鸫的歌。"
      },
      {
        "label_zh": "结尾·另一个王国",
        "meaning_zh": "副歌最后一次响起之后，她补上一句：近旁还有另一个王国，要趁它消失之前赶快行动。童年的王国消逝并不等于一切结束，歌在催促中收尾，而不是在绝望中。"
      }
    ]
  },
  "gulf-winds::O Brother!": {
    "album": "Gulf Winds",
    "album_year": 1976,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "迪伦1976年1月在《Desire》中发表《Oh, Sister》，以兄妹相称、带宗教意味地请求亲近；同年11月贝兹以《O Brother!》回敬，副歌式的劝告是“放轻松、放轻些，但你得接住”。她说对方有耶稣般的眼睛、毒蛇般的舌头，问他何时才明白离不开身边那位穿鹿皮的女士；她认识他很久了，请他解释自己怎么就成了他的妹妹。她还指责他亏待终身朋友、被寄生虫与谄媚者包围、会在她转身时掷来匕首。但结尾不是绝交：她说对他的爱贯穿一生、不愿浪费，若有勇气，她会把友谊押上，教他如何“接住”。乐评普遍把这首歌读作写给迪伦，歌词中的“女士”与兄妹称呼都与《Oh, Sister》呼应。",
    "key_line_original": "Did I come to be your sister?",
    "key_line_zh": "我怎么就成了你的妹妹？",
    "language": "en",
    "listening_note_zh": "与迪伦的《Oh, Sister》连着听，听她如何把他的宗教式恳求改写成带笑的责备。",
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 合辑页，兜底）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为合辑页兜底，请在合辑内点开本曲查看歌词。",
      "provider": "Apple Music",
      "url": "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314",
      "version": "Joan Baez 版（收于 The Complete A&M Recordings）"
    },
    "songwriters": [
      "Joan Baez"
    ],
    "sources": [
      "http://en.wikipedia.org/wiki/Gulf_Winds",
      "https://faroutmagazine.co.uk/the-heartfelt-songs-bob-dylan-and-joan-baez-wrote-about-each-other/",
      "https://americansongwriter.com/3-songs-joan-baez-supposedly-wrote-about-bob-dylan/"
    ],
    "theme_zh": "直接回应迪伦的《Oh, Sister》：她反问自己怎么成了他的“妹妹”，并数落他对老朋友与身边人的刻薄。",
    "title": "O Brother!",
    "verse_sections": [
      {
        "label_zh": "第一节·耶稣的眼睛",
        "meaning_zh": "她说他有耶稣般的眼睛，却说着毒蛇般的话；大家本来好好地坐在人间，他到底从哪儿冒出来的？他身边那位穿鹿皮的女士自有魅力，他何时才明白自己根本离不开她？劝告随即响起：放轻松，但接住。"
      },
      {
        "label_zh": "第二节·怎么成了妹妹",
        "meaning_zh": "她说那位女士的力量来自女神与星辰，他的力量来自树木、溪流，还有一点火星生活。她认识他已经很久，请他行行好告诉她：以圣父圣子之名，她怎么就成了他的妹妹？这是对《Oh, Sister》最直接的回敬。"
      },
      {
        "label_zh": "第三节·亏待朋友",
        "meaning_zh": "她指责他亏待终身朋友，几乎不给借口，反问谁赐他王冠来分发这些虐待。那位女士知道这些事却不被压垮；她也知道，只是她的反应如雷霆。责备里仍有对那位女士的敬意。"
      },
      {
        "label_zh": "第四节·寄生虫与匕首",
        "meaning_zh": "她说他被寄生虫与谄媚者包围，她去看他时得先服凝血剂，因为他掷匕首时总趁她转身、正在为他做小事的时候。夸张的玩笑之下，是多年相处中真实的受伤经验。"
      },
      {
        "label_zh": "结尾·把友谊押上",
        "meaning_zh": "她说小弟弟来敲门时，她不想让他失落，可自己刚经历坠落；她对他的爱贯穿一生、不愿浪费，但他给出的东西他自己也不会想尝。若有勇气冒险或了断，她会把友谊押上，教他如何接住。"
      }
    ]
  },
  "gulf-winds::Time Is Passing Us By": {
    "album": "Gulf Winds",
    "album_year": 1976,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "这首歌常被放在迪伦的影子下听：歌里说最初几年“扮演我们时代的传奇”很好玩，有人议论他们在盛年渐行渐远；两人没有太多共同点，除了彼此太相像。但歌词本身没有点名，本站只把它读作写给一位共同成名、如今疏远的旧人。她说他偶尔召唤她，她总是赶去，可她的火车进站时他似乎并不在乎；从他游移的眼角，她读出两人是最先知道时间正在流走的人。结尾的画面很克制：她坐银椅、他坐金椅，他说有承诺在身，她说自己在变老；船已归港、夜色涌入。最后三行却留了余地：若把两人放逐漂流、错开几颗星，她还愿意再试一次。",
    "key_line_original": "our time is passing us by",
    "key_line_zh": "我们的时间正从身边流走。",
    "language": "en",
    "listening_note_zh": "听每节末尾同一句判词的语气变化，最后一节的“再试一次”是全歌唯一的转机。",
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 合辑页，兜底）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为合辑页兜底，请在合辑内点开本曲查看歌词。",
      "provider": "Apple Music",
      "url": "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314",
      "version": "Joan Baez 版（收于 The Complete A&M Recordings）"
    },
    "songwriters": [
      "Joan Baez"
    ],
    "sources": [
      "http://en.wikipedia.org/wiki/Gulf_Winds",
      "https://bob-dylan.org.uk/archives/26165",
      "https://oregonnews.uoregon.edu/lccn/2004260239/1977-01-20/ed-1/seq-12/ocr.txt"
    ],
    "theme_zh": "两个曾经的“时代传奇”在盛年渐行渐远：她坐银椅、他坐金椅，时间正从两人身边流走。",
    "title": "Time Is Passing Us By",
    "verse_sections": [
      {
        "label_zh": "第一节·南方的月亮",
        "meaning_zh": "月亮低垂在南方，青蛙在湖上睡着。她问对方可知道眼泪会汇成细流、心能反复破碎。这也许是最后一次了，若她的精神不能振作飞起；虽然悲伤，却可能是真的：他们的时间正从身边流走。"
      },
      {
        "label_zh": "第二节·召唤与火车",
        "meaning_zh": "他偶尔召唤她，她总是努力赶到；可每当她的火车进站，他似乎并不真的在乎。她唯一能从他游移的眼角读出的，是两人其实最先知道，他们的时间已经在流走了。"
      },
      {
        "label_zh": "第三节·时代的传奇",
        "meaning_zh": "最初几年扮演“我们时代的传奇”很好玩，有人议论他们在盛年渐行渐远。两人没有太多共同点，除了彼此太相像；她为此懊恼，因为他是她生命的很大一部分，可时间仍在流走。"
      },
      {
        "label_zh": "结尾·银椅与金椅",
        "meaning_zh": "她坐银椅、他坐金椅，他说有承诺在身，她说自己在变老；她可以起身评论晚霞的颜色，可船已归港、夜色涌入。最后她留下一线希望：若放逐漂流、错开几颗星，她还愿意再试一次。"
      }
    ]
  },
  "gulf-winds::Stephanie's Room": {
    "album": "Gulf Winds",
    "album_year": 1976,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "歌曲以一段对话开场：对方说她爱得精致、问能否做最好的朋友、能否永远爱他，她笑着答应又反问“但你会吗”。满月倾泻在斯蒂芬妮的房间里，对方说会永远记得山丘的影子，她仍问：你会吗？她看清对方是眼里有魔鬼的海盗，唯一偷走的是她的笑声与她为充盈他而造的爱；清晨的白雪令她害怕，他却照样出航。她说不会改变他的习惯，也知道船沉会要他的命；他身边的女士们来来去去，她只想像斯蒂芬妮一样被特别地、常常地记住。结尾五只红尾鹰盘旋，他说会带来好运、说很快再见，她最后一次问：你会吗？有乐评称此歌隐晦回忆她与大卫·克罗斯比在坦格尔伍德附近Wheatleigh庄园的时光，但仅有单一来源，斯蒂芬妮的身份也未核实，本站标注为不确定。",
    "key_line_original": "just want to be remembered",
    "key_line_zh": "只想被记住。",
    "language": "en",
    "listening_note_zh": "听反复出现的“你会吗”如何从俏皮变成不安，钢琴与弦乐托着这场告别。",
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 合辑页，兜底）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为合辑页兜底，请在合辑内点开本曲查看歌词。",
      "provider": "Apple Music",
      "url": "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314",
      "version": "Joan Baez 版（收于 The Complete A&M Recordings）"
    },
    "songwriters": [
      "Joan Baez"
    ],
    "sources": [
      "https://theartsdesk.com/node/86897",
      "https://www.cancioneros.com/lyrics/song/1441217/stephanie-s-room-joan-baez",
      "http://en.wikipedia.org/wiki/Gulf_Winds"
    ],
    "theme_zh": "在斯蒂芬妮的房间里，满月如千河倾泻；她只求像斯蒂芬妮一样被特别地、常常地记住，并反复问：你会吗？",
    "title": "Stephanie's Room",
    "verse_sections": [
      {
        "label_zh": "开头·对话与满月",
        "meaning_zh": "对话中对方说她爱得精致，问能否做最好的朋友、能否永远爱他；她说从未对他撒谎，笑着答应，又反问他会不会。她希望有一种新方式歌唱满月——满月如千条河流倾泻在斯蒂芬妮的房间里。"
      },
      {
        "label_zh": "第二节·海盗",
        "meaning_zh": "他从没向她兜售她不会买的货色，可她阅历已深，凭眼里的魔鬼认得出海盗。他唯一从她这里偷走的，是笑声和她为充盈他而造的爱。清醒与纵容在这一节里同时存在。"
      },
      {
        "label_zh": "第三节·白雪与出航",
        "meaning_zh": "清晨的白雪令她有点害怕，他却照样出航，海上的事自有不同。她说不会试图改变他的习惯，也清楚若他的船沉没，那会要他的命。爱在这里表现为不挽留、只知情。"
      },
      {
        "label_zh": "结尾·红尾鹰",
        "meaning_zh": "在他之前与之后来去的女士们都很相似，都是他快乐小游戏的一部分；她只想像斯蒂芬妮一样被特别地、常常地记住。五只红尾鹰在空中盘旋，他说会带来好运，随即告别，说很快再见——她问：你会吗？"
      }
    ]
  },
  "gulf-winds::Gulf Winds": {
    "album": "Gulf Winds",
    "album_year": 1976,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "标题曲不是写迪伦，而是贝兹最完整的自传歌：她只用一把木吉他自弹自唱，像回到了最早的纯民谣录音。副歌反复出现五次——海湾的风带来新月下闪光的飞鱼，指向黎明将破的地平线，冷却孤独码头上的她，回响父亲在墨西哥小镇知道的歌。她唱三姐妹的西班牙名字、自己是中间那个；唱棕色皮肤在美国做“公主”的难处，母亲抚平她忧愁的眉头。她唱祖父辈是牧师、父亲十来岁就在父母的教堂讲道，母亲穿教区居民的旧衣、不信地狱，外祖父曾与美国革命女儿会抗争。她唱父亲为给孩子真实的东西拒绝许多工作，在美国做有理想的科学家之难，母亲记账、种园、周四买鱼、喂饱家人与陌生人。结尾父亲秋天要去印度，父母努力维系却无法兼顾一切，她为两人祈祷、为两人唱这首歌。",
    "key_line_original": "Echo the songs my father knew",
    "key_line_zh": "回响我父亲知道的歌。",
    "language": "en",
    "listening_note_zh": "请整首听完：只有人声与木吉他，副歌五次回来像潮汐，把家庭史一节节送回岸边。",
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 合辑页，兜底）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius）。注意：Shazam有一页标题误标为Autumn Leaves、正文实为本曲歌词，因标题与曲目不符不采用。故诚实标注为合辑页兜底，请在合辑内点开本曲查看歌词。",
      "provider": "Apple Music",
      "url": "https://music.apple.com/us/album/the-complete-a-m-recordings/1425147314",
      "version": "Joan Baez 版（收于 The Complete A&M Recordings）"
    },
    "songwriters": [
      "Joan Baez"
    ],
    "sources": [
      "http://en.wikipedia.org/wiki/Gulf_Winds",
      "https://en.debaser.it/joan-baez/gulf-winds/review",
      "https://bob-dylan.org.uk/archives/26165"
    ],
    "theme_zh": "十分半钟的自传长歌：三姐妹、墨西哥裔父亲与不信地狱的母亲，海湾的风带回飞鱼与父亲在墨西哥小镇唱过的歌。",
    "title": "Gulf Winds",
    "verse_sections": [
      {
        "label_zh": "开头·码头与副歌",
        "meaning_zh": "只有大风吹起时她才希望头发留长，穿过秋叶唱一首古老的歌，或在夜晚的广场边坠入爱河；她只是今夜在此、想着自己在彼处。码头上风高，她的灵魂如姐姐的幽灵向南跨过幽暗海面，追溯祖先。副歌随即带来飞鱼与父亲的歌。"
      },
      {
        "label_zh": "第一节·三姐妹",
        "meaning_zh": "年幼时她眼睛明智，父亲待她很好；他没有一群儿子，只有另外两个女孩和她。若用西班牙名字，三姐妹依次是塔莉娅、玛格丽塔与胡安妮塔，她是中间那个。纱门把恶魔关在屋里，他们辗转迁徙；棕色皮肤在美国做公主并不容易，母亲问她为何背负全世界的重量。"
      },
      {
        "label_zh": "第二节·牧师与不信地狱的母亲",
        "meaning_zh": "祖父辈都是牧师，父亲十来岁就在父母的教堂讲道；母亲穿教区居民的衣服，不相信地狱，她的父亲曾与美国革命女儿会抗争。孩子们被送去找主日学，几乎试遍了所有；一位牧师叫他们大声唱，另一位叫他们在世上行善。"
      },
      {
        "label_zh": "第三节·科学家的理想",
        "meaning_zh": "父亲拒绝许多工作，只为给孩子一些真实的东西；在美国做有理想的科学家并不容易。母亲记账簿、照料菜园，周四向鱼贩买鱼，喂饱全家与陌生人。她说时间会带走大半所知，但今夜记忆清晰，她要与弱者打球、与受委屈的孩子同坐。"
      },
      {
        "label_zh": "结尾·父亲去印度",
        "meaning_zh": "父亲秋天要去印度，父母努力维系却无法兼顾一切。她会想念他，他发间已有少许灰白——不多，因为墨西哥人不老去，只是做准备。若他去印度，她最想念他；母亲大概留在家里，担心自己是否做错。她为两人祈祷，为两人唱这首歌，副歌最后一次响起。"
      }
    ]
  },
  "blowin-away::Sailing": {
    "album": "Blowin' Away",
    "album_year": 1977,
    "title": "Sailing",
    "category": "C",
    "songwriters": [
      "Gavin Sutherland"
    ],
    "language": "en",
    "theme_zh": "穿越风浪与夜空，只为靠近你、获得自由；作者说这其实是人类走向自由与圆满的精神远航。",
    "interpretation_zh": "加文·萨瑟兰1972年与兄弟组成的萨瑟兰兄弟乐队首录此歌，单曲只到英国榜第54位；罗德·斯图尔特1975年翻唱后成为国际大热、英国四周冠军，琼·贝兹正是在这股热潮后把它选作新专辑开场。萨瑟兰曾澄清：多数人以为是青年横渡大西洋去见恋人，其实写的是人类一生走向自由、与至高者相遇的精神旅程。贝兹清亮的高音把海浪唱得像祈祷，开场即定下全碟“远行与归家”的基调。",
    "key_line_original": "to be near you, to be free",
    "key_line_zh": "为了靠近你，为了自由。",
    "listening_note_zh": "听副歌由“我”变为“我们”时声部的打开感，独行变成了众人同航。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blowin%27_Away",
      "https://en.wikipedia.org/wiki/Sailing_(Sutherland_Brothers_song)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "歌者说自己正在航行，跨海回家，穿过汹涌的水面，只为靠近对方、获得自由。海不是风景，而是必须渡过的阻隔；“回家”与“靠近你”被叠在一起，归宿因此有了人的面孔。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "意象从海面升到天空：他像鸟一样飞翔，掠过高高的云层，仍是为与对方在一起、为自由。航行与飞翔互相替换，旅程不再受交通方式限制，更像灵魂的移动。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他在远方的黑夜里呼唤：你能听见我吗？他说自己在消亡、一直在哭泣、一直在努力，能否相见谁也说不准。先前的笃定在这里裂开，露出远行者最脆弱的不确定。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "主语变成“我们”：众人一起跨海航行、穿过风浪，只为靠近、只为自由，并向主呼求。个人的渴望汇成集体的祷告，歌曲在合唱般的重复中靠岸。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，Rod Stewart 热门版）",
      "url": "https://music.apple.com/us/song/sailing-2008-remaster/295535279",
      "provider": "Apple Music",
      "version": "Rod Stewart 版（1975年热门翻唱版，非琼版）",
      "notes": "未找到可信的琼版单曲歌词页；此为使本歌走红的斯图尔特版，词曲作者标注为 Gavin Sutherland，歌词与琼版大体相同。已打开验证标题与演唱者。",
      "language": "en"
    }
  },
  "blowin-away::Many a Mile to Freedom": {
    "album": "Blowin' Away",
    "album_year": 1977,
    "title": "Many a Mile to Freedom",
    "category": "C",
    "songwriters": [
      "Steve Winwood",
      "Anna Capaldi"
    ],
    "language": "en",
    "theme_zh": "离自由还有许多英里，要像河流一起流淌、像雪一起融化。",
    "interpretation_zh": "这是英国乐队 Traffic 1971年专辑《The Low Spark of High Heeled Boys》中的长曲，原版七分多钟，由史蒂夫·温伍德与安娜·卡帕尔迪（鼓手吉姆·卡帕尔迪之妻）合写；贝兹把它压缩成不到三分钟的明亮小品。青鸟、许愿井、驯鹿与谷物等童话意象层层叠加，自由被写成一段需要众人同行的路，而不是一个人冲刺的终点。她轻快的唱法让原曲的迷幻雾气散开，只剩清晨般的希望。",
    "key_line_original": "together we flow like the river",
    "key_line_zh": "我们一起像河流那样流淌。",
    "listening_note_zh": "对比 Traffic 原版的长篇即兴，听贝兹如何把七分钟的雾气收束成三分钟的晴空。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blowin%27_Away",
      "https://en.wikipedia.org/wiki/The_Low_Spark_of_High_Heeled_Boys"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "离自由还有许多英里，还有许多微笑要诉说；请让青鸟从许愿井的心里为你歌唱。召唤驯鹿来此吃草、谷物在此生长之后，两人便像河流一起流、像雪一起融。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "许多念头没有答案，许多故事要讲，青鸟与许愿井的意象再次出现。若你问我生命的理由，答案仍是那句副歌：一起如河流动，一起如雪消融。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "歌名被反复吟唱，距离从“许多英里”慢慢变成“只剩几英里”。自由没有突然降临，而是在重复中一点点靠近，结尾因此带着耐心而非狂喜。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music，Traffic 原版专辑页，兜底）",
      "url": "https://music.apple.com/us/album/the-low-spark-of-high-heeled-boys-bonus-track/1440911725",
      "provider": "Apple Music",
      "version": "Traffic 原版（收于 The Low Spark of High Heeled Boys 专辑页）",
      "notes": "未找到可信的琼版或 Traffic 版单曲歌词页，故诚实标注为原版专辑页兜底，请在专辑内点开本曲查看歌词；已打开验证专辑页且介绍文字提及本曲。",
      "language": "en"
    }
  },
  "blowin-away::Miracles": {
    "album": "Blowin' Away",
    "album_year": 1977,
    "title": "Miracles",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "奇迹每天都在发生：太阳照常升起，忧郁总会过去，另一首歌终将到来。",
    "interpretation_zh": "这是贝兹的自创曲，长达五分多钟，是全碟最内省的段落之一。她把“奇迹”从神迹拉回日常：清晨醒来、海与阳光、干旱冬天里的灌木。歌里坦承自己许久没有恋爱、年纪渐长便越发挑剔难相处，也承认人人都在苦难里有一小份股份。她并不假装已经痊愈，只是坐在阳光里等下一首歌来——对一位以歌为业的人，这就是最实际的信仰。",
    "key_line_original": "miracles keep happening",
    "key_line_zh": "奇迹不断发生。",
    "listening_note_zh": "听她唱“等那首歌来”时的停顿，整首歌本身正是那首等来的歌。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blowin%27_Away",
      "https://en.debaser.it/joan-baez/blowin-away/review"
    ],
    "verse_sections": [
      {
        "label_zh": "开头",
        "meaning_zh": "奇迹不断发生，今天太阳从东方升起，她第一百万次叹着气坐起来，看黎明把夜晚推开。忧郁只能持续那么久，深渊里终会升起另一首歌，她坐在海与阳光之间等待。"
      },
      {
        "label_zh": "中间段",
        "meaning_zh": "她说不必是黑人才能唱蓝调，只要心里发蓝就够了；自我放纵是普遍的，青春不过是排练。环顾四周，每个人都在苦难中占有一小份股份，谁也不比谁更无辜。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "等她找回嗓音，就会为你唱一首歌；人在高处时就在高处，跌到低处时别无选择。这句近乎宿命的坦白不带怨气，反而像接受潮汐涨落的平静。"
      },
      {
        "label_zh": "后段",
        "meaning_zh": "冬天没有雨，干旱让灌木提醒她久未恋爱：越长大越挑剔、越难相处，柏树与雪松无法嫁接。情绪如海变化，她想成为许多种人，只能继续坐在阳光里等歌。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Shazam 专辑页，兜底）",
      "url": "https://www.shazam.com/album/385804027/blowin-away",
      "provider": "Shazam",
      "version": "Joan Baez 版（Blowin' Away 专辑页）",
      "notes": "未找到可信的琼版单曲歌词页（官方/Shazam单曲/Apple单曲/Musixmatch/Genius），故诚实标注为 Shazam 专辑页兜底，请在专辑内点开本曲查看歌词；已打开验证专辑页标题与艺人无误。",
      "language": "en"
    }
  },
  "blowin-away::Yellow Coat": {
    "album": "Blowin' Away",
    "album_year": 1977,
    "title": "Yellow Coat",
    "category": "C",
    "songwriters": [
      "Steve Goodman"
    ],
    "language": "en",
    "theme_zh": "久别重逢时问一句：你最后买到那件黄外套了吗？小物件承载着整段旧情。",
    "interpretation_zh": "史蒂夫·古德曼是芝加哥民谣作者，以《City of New Orleans》闻名；《Yellow Coat》收在他的1971年同名首张专辑里，贝兹当年录《Blessed Are...》时就在纳什维尔与古德曼、约翰·普赖恩等人相识。歌里没有大事件，只有窗台的花、没读完的信、替朋友看孩子时谈起的生育计划。黄外套买没买到并不重要，重要的是两个人都在用琐碎问题试探：我们错过的生活，还在不在那里。",
    "key_line_original": "did you ever get to buy that yellow coat",
    "key_line_zh": "你最后买到那件黄外套了吗？",
    "listening_note_zh": "听贝兹把连珠炮似的提问唱得克制，克制之下全是没说出口的遗憾。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blowin%27_Away",
      "https://en.wikipedia.org/wiki/Steve_Goodman_(album)"
    ],
    "verse_sections": [
      {
        "label_zh": "开头",
        "meaning_zh": "好久不见，你过得怎样？你买到那件黄外套了吗？窗台上的花在你进门时还微笑吗？我写的信你读了吗？一连串具体小事，把多年空白瞬间填满。"
      },
      {
        "label_zh": "中间段",
        "meaning_zh": "她说自己圣诞节后一直在路上，其余没什么可说；酒喝得少了些，又写了一首歌，只希望对方别那样看着她。巡演生活被轻轻带过，真正的重量在目光里。"
      },
      {
        "label_zh": "回忆段",
        "meaning_zh": "她想起清晨在公园散步、替朋友照看孩子的夜晚，以及两人谈起要自己的孩子，却想不起为什么始终没有。邻居是否还抱怨音乐太吵，旧日子在细节里复活。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "去纽约要开两天车，她该走了，天气似乎变冷了。临别又问起黄外套——问题绕回原点，答案其实已不重要，重要的是多年之后，她依然记得那件外套。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，Steve Goodman 原作者版）",
      "url": "https://music.apple.com/xk/song/yellow-coat/254474828",
      "provider": "Apple Music",
      "version": "Steve Goodman 版（词曲作者本人）",
      "notes": "未找到可信的琼版单曲歌词页；此为作者本人版本，页面标题为 Song with Lyrics，歌词与琼版大体相同。已打开验证标题与演唱者。",
      "language": "en"
    }
  },
  "blowin-away::Time Rag": {
    "album": "Blowin' Away",
    "album_year": 1977,
    "title": "Time Rag",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "唱片销量下滑，经纪人安排《时代》杂志采访，记者却只想打听迪伦——她用一首近乎说唱的歌回敬。",
    "interpretation_zh": "这是全碟最出名的自创曲。贝兹以自嘲开场：奔向中年，音乐生涯漏了一页，销量下滑，管理层忙着用新鲜曝光把她推回榜首。于是有了与《时代》周刊记者的采访：她滔滔谈爱尔兰、智利、诗歌与政治、政治犯与性取向，对方真正关心的却似乎只有她与鲍勃·迪伦的旧事。她后来笑称这是一首说唱歌——1977年，离说唱走红还有两年。结尾她撂下话：打心底里，她根本不在乎自己在排行榜上的位置。",
    "key_line_original": "I don't give a damn where I stand",
    "key_line_zh": "我根本不在乎我排在哪里。",
    "listening_note_zh": "听她连珠炮般的念唱与 funk 贝斯线，愤怒被节奏驯成了幽默。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blowin%27_Away",
      "https://bohemian.com/joan-baez-1-2/"
    ],
    "verse_sections": [
      {
        "label_zh": "开头",
        "meaning_zh": "她飞奔着迈向中年，音乐生涯仿佛漏掉一页，唱片销量开始下滑，管理层顿时忙乱起来，说她需要新鲜曝光，只要点头，他们就把她重新推上顶峰。"
      },
      {
        "label_zh": "采访邀约",
        "meaning_zh": "她答应试试，挂了电话正做着变成别人的白日梦，电话又响：能赶上一月刊的《时代》杂志，只要下周一下午两点到四点接受采访。她嘴上吐槽，心里却记在日历上。"
      },
      {
        "label_zh": "等待与幻想",
        "meaning_zh": "她想象采访者也许是个和善的人，两人会忘掉任务开车去法国；大日子临近，她扫车道、打扮、整理靠垫，对方却迟到三小时，摄影师还在山里迷路。"
      },
      {
        "label_zh": "采访本身",
        "meaning_zh": "记者终于到来，她好奇他的兴趣，滔滔列出世界清单：爱尔兰、智利、非洲、诗歌与政治、母职与合成器、政治犯与性取向——而对方的兴趣显然另有所指。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "她把话说透：打心底里，她根本不在乎自己在排行榜上站在哪里。名气游戏被她用一首歌拆穿，讽刺的锋芒最后落在坦然上，排行榜的数字再也绑不住她。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Shazam 专辑页，兜底）",
      "url": "https://www.shazam.com/album/385804027/blowin-away",
      "provider": "Shazam",
      "version": "Joan Baez 版（Blowin' Away 专辑页）",
      "notes": "未找到可信的琼版单曲歌词页（官方/Shazam单曲/Apple单曲/Musixmatch/Genius），故诚实标注为 Shazam 专辑页兜底，请在专辑内点开本曲查看歌词；已打开验证专辑页标题与艺人无误。",
      "language": "en"
    }
  },
  "blowin-away::A Heartfelt Line or Two": {
    "album": "Blowin' Away",
    "album_year": 1977,
    "title": "A Heartfelt Line or Two",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "今晚坐下来写一两句真心话，献给所有在低谷时扶过她的人。",
    "interpretation_zh": "贝兹自嘲：业界词曲作者写了她唱的大多数歌，也没人能唱得像她；今晚她要自己写一两句发自内心的话，若写得好，每一个字都归功于“你”——而这个“你”是许多人：那个在她低落时带她出去、想找出她忧郁原因的年轻人，海边野餐时体贴地不打扰她、临走只说一句“你对我们意义重大”的夫妇，还有她称为朋友的那群“吉普赛人”。这是一封写给歌迷与朋友的感谢信，也是她对“成名”最温柔的回答。",
    "key_line_original": "I owe every word to you",
    "key_line_zh": "每一个字我都欠你的。",
    "listening_note_zh": "听副歌每次回来时“你”的所指如何扩大，从一个人变成所有人。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blowin%27_Away",
      "https://en.debaser.it/joan-baez/blowin-away/review"
    ],
    "verse_sections": [
      {
        "label_zh": "开头",
        "meaning_zh": "业界的词曲作者写了她唱的大多数歌，也没人能唱得像她；今晚她要坐下来写一两句真心话，若写得足够好，每一个字都归功于你。创作的谦卑与自信同在。"
      },
      {
        "label_zh": "致年轻人",
        "meaning_zh": "她想起那个被她认为太年轻、不懂悲伤的孩子，却在她低落时带她出门，想找出她忧郁的原因。她笑说那孩子仿佛已经活了一百五十年，体贴与年龄无关。"
      },
      {
        "label_zh": "致海边夫妇",
        "meaning_zh": "一对在海边野餐的夫妇瞥了她一眼，又把目光收回孩子与食物，不愿打扰；临走时男人俯身说：你对我们意义重大，不想打扰你，祝你有美好的一天。"
      },
      {
        "label_zh": "致朋友们",
        "meaning_zh": "还有她称为朋友的那群吉普赛人，对生活方式与他们迥异的她说话格外小心，在她低落时有圣徒般的耐心。她只恨找不到足够好的话，祝他们一切都好。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Joan Baez 版）",
      "url": "https://www.shazam.com/song/385804315/a-heartfelt-line-or-two",
      "provider": "Shazam",
      "version": "Joan Baez 版",
      "notes": "已打开验证：标题、演唱者 Joan Baez、1977年6月1日发行、收于 Blowin' Away；抓取文本未显示歌词全文，请在页面 LYRICS 页签查看。",
      "language": "en"
    }
  },
  "blowin-away::I'm Blowin' Away": {
    "album": "Blowin' Away",
    "album_year": 1977,
    "title": "I'm Blowin' Away",
    "category": "C",
    "songwriters": [
      "Eric Kaz"
    ],
    "language": "en",
    "theme_zh": "被浪漫、宴请与舞蹈包围过，生活却失去神秘，爱是盲的，找不到她，她正被吹散。",
    "interpretation_zh": "埃里克·卡兹是七十年代备受歌手青睐的词曲作者，邦妮·雷特1975年已唱过这首歌，贝兹则干脆用它给整张专辑命名。歌词极简：两段主歌加反复的副歌。影子一次次带走她的爱又离开，她抛下愚蠢的骄傲、走遍大地与海洋，爱依然找不到她。“被吹走”既是专辑的标题意象，也是贝兹当时处境的写照——换了唱片公司、销量下滑、形象被要求重塑，她唱的正是那种无处着陆的感觉。",
    "key_line_original": "love is blind and it cannot find me",
    "key_line_zh": "爱是盲的，它找不到我。",
    "listening_note_zh": "听副歌里“影子”一词的重复，爱不是被夺走，而是被影子带走的。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blowin%27_Away",
      "https://en.wikipedia.org/wiki/Home_Plate_(album)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "她被浪漫追求、被宴请、被邀跳舞，经历过疯狂的夜晚与狂野的时光，生活却失去了神秘。爱是盲的，找不到她；她正被吹散，影子带走她的爱然后离开。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "她一遍遍唱自己正在被吹走，影子不断带走她的爱、离她而去。重复本身就是内容：同样的失去发生了一次又一次，她只能看着它发生。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "她抛下了愚蠢的骄傲，说自己要最后一次沉下去；她搜遍大地、航遍海洋，爱依然是盲的、找不到她。努力与寻找都试过了，无力感因此更深。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "副歌再起，最后指向具体的“你”：是你不断带走我的爱、离我而去。抽象的影子落到一个人身上，整首歌的哀怨终于有了具体的收信人，也有了告别的方向。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Linda Ronstadt 版）",
      "url": "https://www.shazam.com/song/880534881/blowing-away",
      "provider": "Shazam",
      "version": "Linda Ronstadt 版（题作 Blowing Away，非琼版）",
      "notes": "未找到可信的琼版单曲歌词页；此为同一 Eric Kaz 作品的另一著名版本，页面标注词曲作者 Eric Kaz，歌词与琼版大体相同。已打开验证标题与作者，抓取文本未显示歌词全文，请在 LYRICS 页签查看。",
      "language": "en"
    }
  },
  "blowin-away::Luba the Baroness": {
    "album": "Blowin' Away",
    "album_year": 1977,
    "title": "Luba the Baroness",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "写给巴黎故人卢芭与她三个儿子的一封长信：华贵往事、父辈之死与长子之殇。",
    "interpretation_zh": "卢芭即柳博芙·克拉辛，布尔什维克外交家之女，丈夫埃马纽埃尔·达斯捷是法国抵抗运动人物、《游击队之歌》词作者之一；贝兹是这个家庭的朋友。歌中回忆六十年代的巴黎：最好的酒、最好的餐厅、三个儿子。丈夫1969年去世，长子让-弗朗索瓦后来也在十一月离世，贝兹得知死讯后写下这首七分钟的华尔兹。次子克里斯托夫被迫成为“长子”，幼子热罗姆偏爱阴暗角落；结尾卢芭的信里说，小朱利安的手会引领她，小塞巴斯蒂安的父亲在天堂等她。",
    "key_line_original": "you had three sons",
    "key_line_zh": "你有三个儿子。",
    "listening_note_zh": "听华尔兹节奏如何托起长达七分钟的家族史，像翻一本相册。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blowin%27_Away",
      "https://en.wikipedia.org/wiki/Emmanuel_d%27Astier_de_La_Vigerie"
    ],
    "verse_sections": [
      {
        "label_zh": "开头",
        "meaning_zh": "卢芭，那时只有最好的酒、最好的餐厅，六十年代的巴黎，你有三个儿子，英俊的丈夫在侧。贝兹笑说自己与所有人调情，唯独卢芭这位男爵夫人始终高不可攀。"
      },
      {
        "label_zh": "三个儿子",
        "meaning_zh": "幼子热罗姆聪明过人，偏爱阴暗角落，有个孩子叫朱利安；长子让-弗朗索瓦甜美又势利，结了又离，有个孩子叫塞巴斯蒂安。三兄弟的命运被逐一展开。"
      },
      {
        "label_zh": "克里斯托夫",
        "meaning_zh": "她想起十七岁的克里斯托夫、与吉普赛人的家庭晚餐；1969年父亲去世，她看着他长成英俊冲动的富家子，照顾着女王般的母亲，在法国南部办了三天婚礼。"
      },
      {
        "label_zh": "长子之死",
        "meaning_zh": "十一月，让-弗朗索瓦去世，众人在他身旁，她为哭泣道歉——这些事很难藏在心里。电话里克里斯托夫的声音依旧，她感叹：以这种方式成为长子，真是残酷。"
      },
      {
        "label_zh": "结尾的信",
        "meaning_zh": "卢芭的信说，小朱利安的手会好好引领她，小塞巴斯蒂安的父亲在天堂等她。生者与逝者在同一句话里相逢，这首长歌最终在跨越生死的祝福中缓缓收束。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Shazam 专辑页，兜底）",
      "url": "https://www.shazam.com/album/385804027/blowin-away",
      "provider": "Shazam",
      "version": "Joan Baez 版（Blowin' Away 专辑页）",
      "notes": "未找到可信的琼版单曲歌词页（官方/Shazam单曲/Apple单曲/Musixmatch/Genius），故诚实标注为 Shazam 专辑页兜底，请在专辑内点开本曲查看歌词；已打开验证专辑页标题与艺人无误。",
      "language": "en"
    }
  },
  "blowin-away::Altar Boy and the Thief": {
    "album": "Blowin' Away",
    "album_year": 1977,
    "title": "Altar Boy and the Thief",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "献给她的同性恋歌迷：在酒吧的阴影与人群中，人们寻找一点解脱与做自己的地方。",
    "interpretation_zh": "贝兹明言这首歌是献给她的同性恋歌迷的，据报道也与圣莫尼卡一家同性恋酒吧有关；次年她便公开参与反对加州“布里格斯倡议”的义演。歌里的人物一一登场：修眉、缎子般皮肤的舞者，戴翡翠戒指、默默制止打斗的高个子，有妻有子却把半生花在酒吧台球桌边的卡车司机。标题的“祭坛侍童与小偷”是她最喜欢的一对恋人——在点唱机黄蓝的光里相拥起舞。在她眼中，他们永远无羞、无驯、无可指责。注：部分唱片与乐评把标题拼作 Alter Boy。",
    "key_line_original": "unshamed, untamed, and unblamed",
    "key_line_zh": "无羞、无驯、无可指责。",
    "listening_note_zh": "听钢琴伴奏的克制，她不猎奇、不说教，只是陪这些人坐一晚。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blowin%27_Away",
      "https://faroutmagazine.co.uk/joan-baez-six-best-songs/"
    ],
    "verse_sections": [
      {
        "label_zh": "开头",
        "meaning_zh": "夜里，在阴影与人群的安全之中，人们寻找一块不受束缚的地盘，买卖随意的目光。母亲也许曾试图理解，父亲的小男子汉放弃了向首领敬礼，只为寻找一点解脱。"
      },
      {
        "label_zh": "舞者",
        "meaning_zh": "修得精细的眉毛、缎子般的皮肤，笑容魅惑而充满拉丁风情，奥运选手般的身体在舞步上，香水浓得像热气。他辞了工作、改了名字，是酒吧里短暂的明星。"
      },
      {
        "label_zh": "酒吧众生",
        "meaning_zh": "戴翡翠戒指的高个子一言不发制止打斗，警察巡逻而过；有妻有子的卡车司机宁愿把半生花在波希米亚式的台球与解脱里。每个人都有白天之外的另一面。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "她最喜欢的一对恋人在点唱机黄蓝的光里起舞、相拥，如年轻恋人。在她眼中他们永远无羞、无驯、无可指责——祭坛侍童与小偷，为自己争取一点解脱。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Shazam 专辑页，兜底）",
      "url": "https://www.shazam.com/album/385804027/blowin-away",
      "provider": "Shazam",
      "version": "Joan Baez 版（Blowin' Away 专辑页）",
      "notes": "未找到可信的琼版单曲歌词页（官方/Shazam单曲/Apple单曲/Musixmatch/Genius），故诚实标注为 Shazam 专辑页兜底，请在专辑内点开本曲查看歌词；已打开验证专辑页标题与艺人无误。",
      "language": "en"
    }
  },
  "blowin-away::Cry Me a River": {
    "album": "Blowin' Away",
    "album_year": 1977,
    "title": "Cry Me a River",
    "category": "C",
    "songwriters": [
      "Arthur Hamilton"
    ],
    "language": "en",
    "theme_zh": "如今你说你孤独、说你抱歉、说你爱我——那就为我哭出一条河吧，我曾为你哭过一条河。",
    "interpretation_zh": "阿瑟·汉密尔顿1953年写下这首歌，原想给埃拉·菲茨杰拉德在电影里唱，却被删掉；他的高中同学朱莉·伦敦1955年首录并使之成为标准曲，伦敦的版本后来入选美国国会图书馆国家录音登记册。贝兹以柔和的爵士编曲收尾全碟：不控诉、不哀求，只是把对方当年的冷漠原样奉还。歌中“爱太庸俗”一词当年曾让唱片公司高管皱眉，如今听来正是全歌最锋利的一刀。",
    "key_line_original": "I cried a river over you",
    "key_line_zh": "我曾为你哭出一条河。",
    "listening_note_zh": "听她唱标题句时的平静，报复被唱成了优雅的告别。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blowin%27_Away",
      "https://en.wikipedia.org/wiki/Cry_Me_a_River_(1953_song)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "如今你说你孤独，整夜哭泣；那你就为我哭出一条河吧——我曾为你哭出一条河。对方的孤独被轻轻推回，泪水的账目一目了然，谁欠谁的十分清楚。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "如今你说你抱歉，为自己的不忠道歉；那就为我哭出一条河吧，我曾为你哭过。道歉来得太迟，她要的不是歉意，而是与她当年同样分量的眼泪。"
      },
      {
        "label_zh": "桥段",
        "meaning_zh": "你曾把我逼得几乎发疯，自己却不曾掉一滴泪；我记得你说过的一切——你说爱太庸俗，你说你与我结束了。那些旧话被逐句翻出来摆在面前，无可抵赖，也无可挽回。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "如今你说你爱我，那就证明给我看：来吧，为我哭出一条河，因为我曾为你哭过。标题句反复落下，像河水一次次漫过堤岸，把旧情冲得干干净净。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Julie London 成名版）",
      "url": "https://www.shazam.com/song/716358233/cry-me-a-river",
      "provider": "Shazam",
      "version": "Julie London 版（1955年成名版，非琼版）",
      "notes": "未找到可信的琼版单曲歌词页；此为使本歌成为标准曲的伦敦版，已打开验证页面含完整歌词且作者标注为 Arthur Hamilton，歌词与琼版大体相同（琼版个别词句略有出入）。",
      "language": "en"
    }
  },
  "honest-lullaby::Let Your Love Flow": {
    "album": "Honest Lullaby",
    "album_year": 1979,
    "title": "Let Your Love Flow",
    "category": "C",
    "songwriters": [
      "Larry E. Williams"
    ],
    "language": "en",
    "theme_zh": "让爱像山溪一样流淌、像飞鸟一样展开：晴空与烛光都有原因，那就是爱的季节到了。",
    "interpretation_zh": "词曲作者拉里·E·威廉姆斯的这首歌由贝拉米兄弟于1976年唱红，成为他们出道单曲并登上Billboard Hot 100冠军。贝兹把它放在专辑开场，等于先把听众带进阳光里：歌词几乎没有情节，只有反复的劝告——别把感情藏起来，让它流动、生长、飞翔，并把人同一切生灵连在一起。放在一张后来要唱大屠杀记忆与马丁·路德·金之死的专辑开头，这份明亮既是主流流行制作的门面，也像她先提醒自己：爱仍是出发点。",
    "key_line_original": "let your love flow",
    "key_line_zh": "让你的爱流淌。",
    "listening_note_zh": "听副歌里山溪、梦想、飞鸟三个意象如何层层放大，贝兹的清亮高音把乡村流行歌唱得像晨祷。",
    "sources": [
      "https://en.wikipedia.org/wiki/Honest_Lullaby",
      "https://www.shazam.com/song/192660913/let-your-love-flow"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·晴空的原因",
        "meaning_zh": "她说晴朗的天空自有原因，自己心情高扬也有原因：这是爱之光照耀四周的季节。别压抑那份感觉，让它抓住内心，带人在月夜里与恋人同行。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "她劝人让爱像山间溪流一样流淌、随最小的梦想生长、坦然显露；也让爱像飞鸟展开翅膀，把人同一切生灵相连。季节与原因两个词反复收束，像一句简单的答案。"
      },
      {
        "label_zh": "第二节·温暖的夜晚",
        "meaning_zh": "温暖甜蜜的夜晚与烛光同样自有原因。她请人让惊奇把自己带入辽阔、安放在爱的怀抱里，感受雷声般的暖意拂过脸庞——这样的时刻无法退缩。"
      },
      {
        "label_zh": "结尾·副歌重复",
        "meaning_zh": "副歌两度回来，劝告不再推进情节，只是加深确信：爱要流动、生长、飞翔并照耀。歌曲在明亮的重复中结束，为整张专辑定下先爱后哀的次序。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Joan Baez 版）",
      "url": "https://www.shazam.com/song/192660913/let-your-love-flow",
      "provider": "Shazam",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": "已打开验证，页面标题、演唱者、词曲作者与歌词对应无误。"
    }
  },
  "honest-lullaby::No Woman No Cry": {
    "album": "Honest Lullaby",
    "album_year": 1979,
    "title": "No Woman No Cry",
    "category": "C",
    "songwriters": [
      "Vincent Ford"
    ],
    "language": "en",
    "theme_zh": "女人，别哭：回忆特伦奇镇政府院子里的贫穷与友谊，擦干眼泪，一切都会好起来。",
    "interpretation_zh": "这首歌1974年由鲍勃·马利与哭泣者乐队发表于《Natty Dread》，1975年现场版使它成为雷鬼经典。署名作者是文森特·福特，马利在金斯敦特伦奇镇贫民区长大时的朋友，他在当地经营施粥厨房；普遍看法认为歌实际出自马利之手，署名既为让版税支持福特的慈善工作，也可能为避开旧出版合约，此事后来涉讼，1987年法院判归马利遗产方。标题是牙买加土语，意为“女人，别哭”，并非“没有女人就不哭”。贝兹的版本收起雷鬼律动，把它唱成一首安慰歌。",
    "key_line_original": "dry your tears, I say",
    "key_line_zh": "我说，擦干你的眼泪。",
    "listening_note_zh": "听贝兹如何把原版的摇摆感放慢，让副歌的安慰更像对一位具体女子的低语。",
    "sources": [
      "https://en.wikipedia.org/wiki/Honest_Lullaby",
      "https://en.wikipedia.org/wiki/No_Woman,_No_Cry",
      "https://en.wikipedia.org/wiki/Vincent_Ford",
      "https://www.shazam.com/song/1469575886/no-woman-no-cry"
    ],
    "verse_sections": [
      {
        "label_zh": "副歌·别哭",
        "meaning_zh": "副歌反复劝一位女子不要哭、不要落泪。语气不是命令，而是陪伴：先把眼泪止住，再慢慢回想走过的路。"
      },
      {
        "label_zh": "第一节·政府院子",
        "meaning_zh": "他记得两人曾坐在特伦奇镇的政府院子里，看着伪善者混在善良人中间；好朋友有的还在，有的已在途中失去。他说在光明的未来里不能忘记过去，所以请她擦干眼泪。"
      },
      {
        "label_zh": "第二节·玉米粥",
        "meaning_zh": "他又想起乔治生起火光、木柴整夜燃烧，两人煮玉米粥分着吃。他的双脚是唯一的车马，只能继续向前走；临行前他留下保证。"
      },
      {
        "label_zh": "桥段与结尾",
        "meaning_zh": "桥段反复说一切都会好起来，像一句必须说很多遍才敢相信的话。副歌最后回来，安慰的对象也从“小亲爱的”变成“小妹妹”，私人记忆扩成了对所有受苦者的劝慰。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Bob Marley & The Wailers 原版）",
      "url": "https://www.shazam.com/song/1469575886/no-woman-no-cry",
      "provider": "Shazam",
      "version": "Bob Marley & The Wailers 版（原版，非琼版）",
      "language": "en",
      "notes": "未找到可信的琼版单曲歌词页；此为原版页，已打开验证标题、演唱者与歌词，歌词与琼版大体相同。"
    }
  },
  "honest-lullaby::Light a Light": {
    "album": "Honest Lullaby",
    "album_year": 1979,
    "title": "Light a Light",
    "category": "C",
    "songwriters": [
      "Janis Ian"
    ],
    "language": "en",
    "theme_zh": "为我点一盏灯，带我回家：一个曾经骄傲响亮的人，如今谦卑沉默，只等恋人开口。",
    "interpretation_zh": "珍妮丝·伊恩写于1970年代中期，收在她1975年专辑《Between the Lines》——那张碟凭《At Seventeen》赢得格莱美。贝兹此前已在《Diamonds & Rust》唱过伊恩的《Jesse》，这次再选一首更私密的。歌中人四处听见恋人的声音、看见他的脸，连星空里都有他的眼睛；她自问是否还能回家。点灯的意象既是等候的信号，也是求救：你不在，太阳就不发光。贝兹唱得克制，把伊恩的自省放大成一种年长者的坦白——骄傲过的人，低头并不容易。",
    "key_line_original": "light a light for me",
    "key_line_zh": "为我点一盏灯。",
    "listening_note_zh": "听每节末尾同一句疑问的语气：从试探到几乎恳求，灯始终没有点亮。",
    "sources": [
      "https://en.wikipedia.org/wiki/Honest_Lullaby",
      "https://janisian.com/songs/light-a-light/",
      "https://en.wikipedia.org/wiki/Between_the_Lines_(Janis_Ian_album)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·无处不在",
        "meaning_zh": "她在每条走廊听见恋人的声音，在每个相框看见他的脸，在每片星空感到他的眼睛，于是问：恋人，我是不是又要回家了？思念先以幻觉的形式出现。"
      },
      {
        "label_zh": "第二节·谦卑与沉默",
        "meaning_zh": "曾经骄傲的她如今谦卑，曾经响亮的她如今沉默，只等着听见对方开口说一句话。姿态的转变说明这段关系里她已退到被动的一端。"
      },
      {
        "label_zh": "副歌·点灯",
        "meaning_zh": "她说你不在时太阳都不发光，请为我点一盏灯、带我回家。灯是黑暗中的坐标，也是对方是否还愿意接纳她的信号。"
      },
      {
        "label_zh": "后段·旧歌与旧错",
        "meaning_zh": "她回忆两人相爱时岁月如日、笑声化开眼泪，如今时光开始褪色。老歌里有智慧，重复旧错里有悲伤，有些功课她其实早已懂得，却仍要再问一次能否回家。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Janis Ian 官方站，作者版）",
      "url": "https://janisian.com/songs/light-a-light/",
      "provider": "Janis Ian 官方网站",
      "version": "Janis Ian 版（词曲作者本人，非琼版）",
      "language": "en",
      "notes": "未找到可信的琼版单曲歌词页；此为作者官方歌词页，已打开验证标题、歌词与版权标注，歌词与琼版大体相同。"
    }
  },
  "honest-lullaby::Song at the End of the Movie": {
    "album": "Honest Lullaby",
    "album_year": 1979,
    "title": "Song at the End of the Movie",
    "category": "C",
    "songwriters": [
      "Pierce Pettis"
    ],
    "language": "en",
    "theme_zh": "像电影散场时响起的那首歌：故事已经结束，音乐还在替人把情绪送出场外。",
    "interpretation_zh": "皮尔斯·佩蒂斯是阿拉巴马州词曲作者，当时在马斯尔肖尔斯录音室做无薪驻场作者，这首歌被贝兹选中成为他职业生涯的起点；他后来为加斯·布鲁克斯、达尔·威廉姆斯等人写歌。佩蒂斯回忆说，《Diamonds & Rust》大卖之后人人都想挤进贝兹的下一张专辑，他能与杰克逊·布朗等作者并列已是大事。这首歌以电影片尾曲作喻：正片讲完之后，仍有一首歌陪观众坐着，把没说完的话唱完。贝兹版有查理·麦考伊的口琴与弦乐，是全碟最具画面感的小品之一；本站未能找到可信的完整歌词页，逐段大意据歌名意象与聆听印象概括，细节待核。",
    "key_line_original": "song at the end of the movie",
    "key_line_zh": "电影结束时的那首歌。",
    "listening_note_zh": "听口琴与小提琴、大提琴如何营造散场氛围，像影院灯光亮起前最后的几分钟。",
    "sources": [
      "https://en.wikipedia.org/wiki/Honest_Lullaby",
      "https://www.piercepettis.com/about",
      "https://en.wikipedia.org/wiki/Pierce_Pettis"
    ],
    "verse_sections": [
      {
        "label_zh": "开头·散场时刻",
        "meaning_zh": "歌曲把人生或一段感情比作一场电影：情节已经走到尽头，字幕将起，只剩下片尾的歌还在响。开场即是告别，语气却并不激烈。"
      },
      {
        "label_zh": "中间段·回望故事",
        "meaning_zh": "歌中人回望已经演完的故事，那些曾经以为重要的场面如今只剩回声。电影的比喻让遗憾有了距离感——可以观看，却不能改写。"
      },
      {
        "label_zh": "副歌·歌还在",
        "meaning_zh": "片尾曲的意义在于陪伴：观众起身离席时，音乐替他们把情绪带出影院。歌里反复的正是这份不舍与体贴。"
      },
      {
        "label_zh": "结尾·走出影院",
        "meaning_zh": "歌曲在散场的余韵中收尾，没有给出续集的承诺。它承认结束，同时相信一首歌能让结束不那么孤单。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Shazam 艺人页，兜底）",
      "url": "https://www.shazam.com/id-id/artist/-/53225",
      "provider": "Shazam",
      "version": "Joan Baez 版（艺人页兜底）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam单曲/Apple单曲/Musixmatch/Genius）及可验证的本专辑页，故诚实标注为 Shazam 艺人页兜底，请在艺人页内搜索本曲查看歌词；已打开验证艺人页标题无误。"
    }
  },
  "honest-lullaby::Before the Deluge": {
    "album": "Honest Lullaby",
    "album_year": 1979,
    "title": "Before the Deluge",
    "category": "C",
    "songwriters": [
      "Jackson Browne"
    ],
    "language": "en",
    "theme_zh": "洪水来临之前：一代理想主义者曾想回到自然，最终却在疲惫与妥协中被洪水卷走。",
    "interpretation_zh": "杰克逊·布朗1974年专辑《Late for the Sky》的收尾曲，写于水门事件与环保运动兴起之时；布朗说灵感来自作家保罗·埃利希。歌里的一代人怀着天真收集工具、想重返自然，却在青春的翅膀破损后，用爱明亮脆弱的光换来浮华的胭脂。贝兹四年前唱过布朗的《Fountain of Sorrow》，这次在马斯尔肖尔斯乐队的伴奏下唱得更开阔；两人后来多次同台合唱此歌。副歌的祈愿——让音乐振奋精神、让房屋护住孩子——是全碟最接近她公共身份的一刻。",
    "key_line_original": "let the music keep our spirits high",
    "key_line_zh": "让音乐使我们的精神高昂。",
    "listening_note_zh": "听副歌两次出现时编曲的推进，末段的幸存者意象让祈愿带上末世感。",
    "sources": [
      "https://en.wikipedia.org/wiki/Honest_Lullaby",
      "https://www.shazam.com/en-us/song/192660961/before-the-deluge",
      "https://mediakits.concord.com/p/75th-birthday-celebration-/liner-notes.html"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·梦想者与傻瓜",
        "meaning_zh": "有些人是梦想者，有些人是傻瓜，他们以天真者的精力计划未来、收集重返自然所需的工具。沙粒在指缝流走，他们伸手去够金环，在动荡的岁月里彼此的心成为避难所。"
      },
      {
        "label_zh": "第二节·疲惫的翅膀",
        "meaning_zh": "有些人尝过欢愉，有些人尝过痛苦，他们乘着青春勇敢疯狂的翅膀在雨中飞翔，羽毛渐渐破损。最终他们用疲惫的翅膀换来生活带来的认命，用爱的光芒换来浮华，转瞬被洪水卷走。"
      },
      {
        "label_zh": "副歌·祈愿",
        "meaning_zh": "她祈愿音乐使精神高昂、房屋护住孩子干燥，造物终将揭示秘密——当我们内心失落的光抵达天空。洪水之后，歌声成了方舟。"
      },
      {
        "label_zh": "后段·愤怒与幸存",
        "meaning_zh": "有些人因大地被滥用而愤怒，奋力保护她，却被她最后时刻的狂怒震慑。沙漏流尽、黎明赤裸时只剩少数人幸存，他们相信自己注定要在洪水之后活下去。副歌再次响起。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Joan Baez 版）",
      "url": "https://www.shazam.com/en-us/song/192660961/before-the-deluge",
      "provider": "Shazam",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": "已打开验证，页面标题、演唱者与歌词对应无误。"
    }
  },
  "honest-lullaby::Honest Lullaby": {
    "album": "Honest Lullaby",
    "album_year": 1979,
    "title": "Honest Lullaby",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "一首诚实的摇篮曲：母亲曾这样唱给她听，如今她唱给儿子加布里埃尔，承诺陪他飞或目送他远去。",
    "interpretation_zh": "标题曲是贝兹写给儿子加布里埃尔·哈里斯的自传歌，她与孩子父亲大卫·哈里斯在1970年代初分开后主要独自抚养他；1980年她还在《布偶秀》上唱过这首歌。歌里先回望自己的少女时代——衬裙、棉布裙、涂得危险的嘴唇，一边虔诚祈祷一边迷恋橄榄球英雄——再追问自己如何熬过那团矛盾，答案是母亲唱过一首诚实的摇篮曲。最后她转向儿子：别人陪你玩时，我希望能找到与你相处的方式，你飞翔时我接住你，若我够格做母亲，就挥手目送你经过。",
    "key_line_original": "an honest lullaby",
    "key_line_zh": "一首诚实的摇篮曲。",
    "listening_note_zh": "听最后一节语气的变化：从回忆母亲转为对儿子说话，摇篮曲完成了两代人的传递。",
    "sources": [
      "https://en.wikipedia.org/wiki/Honest_Lullaby",
      "https://somethingelsereviews.com/2017/12/01/joan-baez-gimme-five/"
    ],
    "verse_sections": [
      {
        "label_zh": "开头·少女时代",
        "meaning_zh": "她回望自己青春的年月：衬裙与棉布裙、摇曳的腰肢、涂得危险的嘴唇。这不是被美化的纯真，而是一个少女真实的矛盾迷宫。"
      },
      {
        "label_zh": "中间段·祈祷与迷恋",
        "meaning_zh": "她一边以耶稣之名虔诚祈祷，一边迷恋橄榄球英雄，把全部精力用在守住自己的贞洁上。虔诚与欲望在同一颗心里拉扯，正是她所谓诚实的来源。"
      },
      {
        "label_zh": "副歌·母亲的歌",
        "meaning_zh": "她问自己如何熬过那一切，答案简单而诚实：她有一位母亲，曾为她唱一首诚实的摇篮曲。歌曲随即化作对母爱的赞歌。"
      },
      {
        "label_zh": "结尾·唱给儿子",
        "meaning_zh": "最后她转向渐渐长大的儿子：别人陪你玩时，我希望找到与你相处的方式，偶尔陪你一整天；你飞翔时我接住你，若我配得上母亲这个称呼，就挥手目送你远去。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Shazam 艺人页，兜底）",
      "url": "https://www.shazam.com/id-id/artist/-/53225",
      "provider": "Shazam",
      "version": "Joan Baez 版（艺人页兜底）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam单曲/Apple单曲/Musixmatch/Genius）及可验证的本专辑页，故诚实标注为 Shazam 艺人页兜底，请在艺人页内搜索本曲查看歌词；已打开验证艺人页标题无误。"
    }
  },
  "honest-lullaby::Michael": {
    "album": "Honest Lullaby",
    "album_year": 1979,
    "title": "Michael",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "迈克尔划船靠岸：她把民谣里所有悲伤的女子与负心的男子一一数过，等一个能渡她过河的人。",
    "interpretation_zh": "传记资料说，迈克尔·纽是贝兹在波士顿大学时的初恋男友，来自特立尼达，1979年这首歌的灵感来自他；但歌词本身更像一幅民谣拼贴画——雾露、乌鸦、斑鸠、玛丽·汉密尔顿、约翰·赖利、乔迪、芭芭拉·艾伦等传统歌谣人物轮番出现，几乎囊括她二十年演唱生涯的全部悲剧女主角。而迈克尔同时也是灵歌《Michael, Row the Boat Ashore》中渡人过约旦河的摆渡者。两种读法并不冲突：初恋的名字被她放进民谣的长河里，私人记忆由此获得了救赎的意象。全碟最长的一首，近六分钟。",
    "key_line_original": "Michael, row the boat ashore",
    "key_line_zh": "迈克尔，把船划向岸边。",
    "listening_note_zh": "听她如何像报幕一样念出一串民谣人名，老歌迷会在每个名字里听见她早年的专辑。",
    "sources": [
      "https://en.wikipedia.org/wiki/Honest_Lullaby",
      "https://lyricstranslate.com/en/joan-baez-michael-lyrics.html",
      "https://www.ladyslipper.org/archive/rel/v2_viewupc3ecb.html?storenr=53&upc=79301830282"
    ],
    "verse_sections": [
      {
        "label_zh": "开头·悲伤的女子们",
        "meaning_zh": "歌曲以传统歌谣的意象开场：雾露、乌鸦、为真爱哀鸣的斑鸠、赤脚的寡妇。她把民谣里受苦的女子一一唤到台前，像在清点自己唱过的全部悲伤。"
      },
      {
        "label_zh": "中间段·负心的男子",
        "meaning_zh": "随后出现的是民谣中的男子：试探忠贞的约翰·赖利、浪荡的铁路男孩、海豹化身的塞尔基、冷酷的爱。女子的悲伤都有来由，歌里并不替谁开脱。"
      },
      {
        "label_zh": "转折·河岸与迈克尔",
        "meaning_zh": "河岸在传统歌里常是谋杀与背叛之地，但迈克尔的到来使它变成约旦河——渡过去便是救赎与自由。他划船靠岸的意象来自灵歌，摆渡者成了这首歌的希望。"
      },
      {
        "label_zh": "结尾·野花与晨露",
        "meaning_zh": "她以野花、晨露中消逝的爱等意象收束：爱会变老变冷，但歌声把这些女子都留了下来。迈克尔的名字最后一次响起，像把整条民谣长河渡向对岸。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Shazam 艺人页，兜底）",
      "url": "https://www.shazam.com/id-id/artist/-/53225",
      "provider": "Shazam",
      "version": "Joan Baez 版（艺人页兜底）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam单曲/Apple单曲/Musixmatch/Genius）及可验证的本专辑页，故诚实标注为 Shazam 艺人页兜底，请在艺人页内搜索本曲查看歌词；已打开验证艺人页标题无误。"
    }
  },
  "honest-lullaby::For Sasha": {
    "album": "Honest Lullaby",
    "album_year": 1979,
    "title": "For Sasha",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "在德国的清晨窗边，她想起大屠杀：为萨莎而唱，也为所有被撕裂的家庭与失去的孩子而唱。",
    "interpretation_zh": "这是贝兹自创曲中最沉重的一首，写于她在德国巡演的见闻：清晨的鸟翼上仿佛有黄色星标，工厂亮着灯，椴树挂着霜，她忽然意识到自己身在何处。歌中有一幕想象的场景——重伤的年轻德国士兵躺在床上，向集中营囚犯求宽恕，坦白自己曾下令焚烧一栋楼，眼看着一位父亲抱着儿子从火中跃下。最后她望向海德堡的落日与大学城的往昔，年轻人的记忆在烛光中闪亮。萨莎的具体身份没有可靠来源说明，本站不作指认；可以确定的是，她把这首歌献给一个名字所代表的全部逝者。她自传中有一章即以此歌为题。",
    "key_line_original": "I sing of it now for Sasha",
    "key_line_zh": "我如今为萨莎唱起它。",
    "listening_note_zh": "听副歌三次回来时主语的变化：从我记得，到我们一起唱，记忆变成了共同的责任。",
    "sources": [
      "https://en.wikipedia.org/wiki/Honest_Lullaby",
      "https://www.shazam.com/song/192661131/for-sasha",
      "https://louisehaynes.substack.com/p/for-sasha-by-joan-baez"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·德国的清晨",
        "meaning_zh": "她站在德国的窗边，一只晨鸟飞近，翼上仿佛有一颗黄星；工厂亮着灯，椴树挂满霜。她忽然想起自己身在何处，想起大屠杀、想起失去的一切——家庭被撕裂、边境被穿越，她为萨莎唱起这首歌。"
      },
      {
        "label_zh": "第二节·士兵的忏悔",
        "meaning_zh": "一位年轻的德国士兵浑身缠着绷带躺在床上，集中营的囚犯走近。他说若你是亚伯、我是该隐，请从我的病床边宽恕我；他坦白是自己下令焚烧那栋楼，转身时看见一位父亲抱着儿子困在高处的火焰中，一跃而下，父子俱亡。"
      },
      {
        "label_zh": "副歌·孩子们",
        "meaning_zh": "副歌再次响起，这次失去的是孩子们。忏悔没有换来赦免的宣告，只有记忆本身被再次确认。"
      },
      {
        "label_zh": "结尾·海德堡",
        "meaning_zh": "落日低垂在海德堡上空，往昔的年轻人以言语成形，过去的幽灵是仁慈的。那曾是他的大学，岁月漫长而精神自由，河流奔向莱茵；烟雾弥漫的酒馆、古堡下的啤酒花园，记忆在烛光中闪亮。最后副歌变成我们一起为萨莎而唱。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Joan Baez 版）",
      "url": "https://www.shazam.com/song/192661131/for-sasha",
      "provider": "Shazam",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": "已打开验证，页面标题、演唱者、词曲作者与歌词对应无误。"
    }
  },
  "honest-lullaby::For All We Know": {
    "album": "Honest Lullaby",
    "album_year": 1979,
    "title": "For All We Know",
    "category": "C",
    "songwriters": [
      "Sam M. Lewis",
      "J. Fred Coots"
    ],
    "language": "en",
    "theme_zh": "谁知道呢，我们也许再也不会相见：所以今晚爱我吧，明天未必会来。",
    "interpretation_zh": "这是1934年发表的爵士标准曲，词作者萨姆·M·刘易斯、曲作者J·弗雷德·库茨，同年已有热门版本，后来比莉·哈乐黛、妮娜·西蒙、纳京高都唱过，1972年唐尼·海瑟薇的版本尤为动人。注意它与卡朋特乐队1971年的同名歌不是同一首。歌词极短：谁知道我们会不会再见，临别前让这一刻甜美些，不要太早说晚安；人生如溪流的涟漪来去，明天是为某些人准备的，却未必会为我们而来。贝兹把它放在专辑尾声，像经历了大屠杀记忆之后，对身边人的一句轻声提醒。",
    "key_line_original": "tomorrow may never come",
    "key_line_zh": "明天也许永远不会来。",
    "listening_note_zh": "听贝兹在标准曲里收起民谣的棱角，唱得像爵士歌手一样贴近麦克风。",
    "sources": [
      "https://en.wikipedia.org/wiki/Honest_Lullaby",
      "https://en.wikipedia.org/wiki/For_All_We_Know_(1934_song)",
      "https://www.rosemaryclooney.com/LyricPages/forallweknow.html"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·也许不再相见",
        "meaning_zh": "她说谁知道呢，我们也许再也不会相见；临走之前，让这一刻再甜美一次。不要太早说晚安，她伸出手，心就在手心里。告别的克制里全是不舍。"
      },
      {
        "label_zh": "第二节·溪流的涟漪",
        "meaning_zh": "谁知道呢，这一切也许只是一场梦；我们如溪流上的涟漪来来去去。所以今晚爱我吧，明天是为某些人准备的，明天也许永远不会来。"
      },
      {
        "label_zh": "结尾·重复的劝告",
        "meaning_zh": "最后一句劝告被重复一次：今晚爱我，明天未必会来。短歌在重复中结束，像把同一句话说两遍，生怕对方没有听清。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Rosemary Clooney 官方站歌词页）",
      "url": "https://www.rosemaryclooney.com/LyricPages/forallweknow.html",
      "provider": "Rosemary Clooney 官方网站",
      "version": "Rosemary Clooney 版歌词页（非琼版）",
      "language": "en",
      "notes": "未找到可信的琼版单曲歌词页；此页已打开验证标题、词曲作者与歌词，歌词与琼版大体相同。"
    }
  },
  "honest-lullaby::Free at Last": {
    "album": "Honest Lullaby",
    "album_year": 1979,
    "title": "Free at Last",
    "category": "C",
    "songwriters": [
      "Joan Baez",
      "George Jackson"
    ],
    "language": "en",
    "theme_zh": "终于自由：她唱一位登上山顶、为众人而死的人，仇恨的捆绑被解开，灵魂得自由。",
    "interpretation_zh": "收尾曲署名贝兹与乔治·杰克逊。需要澄清：这位杰克逊不是1971年死于圣昆廷监狱的黑豹党人乔治·杰克逊——专辑演职员表里他同时担任和声歌手，应是马斯尔肖尔斯的词曲作者乔治·亨利·杰克逊（1945–2013），写过《Old Time Rock and Roll》等热门歌，1977年后回到马斯尔肖尔斯录音室工作，正与制作人巴里·贝克特同处一地；本站据此推断，尚无直接文献证实，标注为不确定。歌词本身指向马丁·路德·金：登上山顶、声音呼唤、夜幕降临、他为众人活过爱过唱过布道过并死去，标题正是金《我有一个梦想》结尾的呼喊。贝兹与金在1960年代多次同行，这首福音式的短歌是她迟到的悼念。",
    "key_line_original": "free at last",
    "key_line_zh": "终于自由了。",
    "listening_note_zh": "听和声如何层层叠起，把两分多钟的短歌唱成教堂里的合唱，专辑在自由的呼喊中落幕。",
    "sources": [
      "https://en.wikipedia.org/wiki/Honest_Lullaby",
      "https://en.wikipedia.org/wiki/George_Jackson_(songwriter)",
      "https://www.amoeba.com/ajax/album_credits.php?id=781428"
    ],
    "verse_sections": [
      {
        "label_zh": "副歌·终于自由",
        "meaning_zh": "副歌反复宣告终于自由：脱离世界与一切罪，登上山顶。自由在这里既是灵魂的解脱，也是民权运动的口号。"
      },
      {
        "label_zh": "第一节·仇恨的捆绑",
        "meaning_zh": "她唱仇恨曾把她捆绑、拖住、弄得迷失方向，直到有人与她同行、释放她的灵魂，陪她和家人走过漫长的公路。个人得救与集体行进被叠在一起。"
      },
      {
        "label_zh": "第二节·不会忘记",
        "meaning_zh": "她说永远不会忘记声音呼唤的时刻、夜幕降临的时刻、他回应呼唤的时刻——他为众人活过、爱过、唱过、布道过，并为众人而死。这是对马丁·路德·金的直接悼念。"
      },
      {
        "label_zh": "结尾·副歌重复",
        "meaning_zh": "副歌一遍遍回来，自由的宣告从个人扩散到所有人。专辑以这首福音短歌结束，像把前面所有私人与历史的悲伤都交给了同一个词：自由。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Shazam 艺人页，兜底）",
      "url": "https://www.shazam.com/id-id/artist/-/53225",
      "provider": "Shazam",
      "version": "Joan Baez 版（艺人页兜底）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam单曲/Apple单曲/Musixmatch/Genius）及可验证的本专辑页，故诚实标注为 Shazam 艺人页兜底，请在艺人页内搜索本曲查看歌词；已打开验证艺人页标题无误。"
    }
  },
  "recently::Brothers in Arms": {
    "album": "Recently",
    "album_year": 1987,
    "title": "Brothers in Arms",
    "category": "C",
    "songwriters": [
      "Mark Knopfler"
    ],
    "language": "en",
    "theme_zh": "垂死士兵向战友告别：雾山是暂时的家，低地才是故乡，人类终究不该向自己的兄弟开战。",
    "interpretation_zh": "Mark Knopfler为Dire Straits1985年同名专辑写的收尾曲，常与1982年福克兰战争联系在一起，写的却不止一场战争。歌中人困在雾气弥漫的异乡山地，盼战友有朝一日回到山谷与农场，不再渴望做“武装的兄弟”；他亲历毁灭与炮火洗礼，感激战友在恐惧中没有抛弃他。贝兹把它放在专辑开场，等于先立下全碟的反战基调：世界被分成许多个，人却只有一个。她的唱法收起原版的电吉他光泽，让告别更像悼词。",
    "key_line_original": "We're fools to make war",
    "key_line_zh": "我们向兄弟开战，真是愚蠢。",
    "listening_note_zh": "听她如何把最后一节唱得几乎不加装饰，审判感全在停顿里。",
    "sources": [
      "https://en.wikipedia.org/wiki/Recently_(album)",
      "https://www.shazam.com/track/5165362/brothers-in-arms"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·雾山与低地",
        "meaning_zh": "士兵说雾气笼罩的山成了他暂时的家，但真正的家永远在低地；他盼战友将来回到自己的山谷和农场，再也不必以并肩作战为荣。"
      },
      {
        "label_zh": "第二节·炮火洗礼",
        "meaning_zh": "穿过毁灭的原野、经历炮火的洗礼，他目睹战友受苦；即便自己也被伤得厉害，战友在恐惧与警报中始终没有抛弃他。"
      },
      {
        "label_zh": "第三节·只有一个世界",
        "meaning_zh": "世上有许多不同的世界、许多不同的太阳，人类却只有一个世界，只是活在彼此隔绝的版本里——分裂是人为的。"
      },
      {
        "label_zh": "结尾·告别与审判",
        "meaning_zh": "太阳沉落、月亮高升，他向战友告别，说人终有一死；星光与掌纹都写着同一句话：向自己的兄弟开战是愚蠢的。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，原唱版）",
      "url": "https://www.shazam.com/track/5165362/brothers-in-arms",
      "provider": "Shazam",
      "version": "Dire Straits 原唱版",
      "language": "en",
      "notes": "未找到可信的琼·贝兹版单曲歌词页，改链原唱版；歌词与琼版基本一致。已打开核实标题、演唱者与完整歌词。"
    }
  },
  "recently::Recently": {
    "album": "Recently",
    "album_year": 1987,
    "title": "Recently",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "贝兹回望六十年代，回应把理想写成幻灭的前夫与八十年代的修正主义者：她说自己是幸存者。",
    "interpretation_zh": "标题曲是贝兹两首原创之一。AllMusic乐评指出，她在歌里正面回应前夫David Harris描写六十年代的低沉回忆录《Dreams Die Hard》，也回应八十年代一股把那个年代的理想全盘改写成天真与失败的风气。贝兹不否认伤痛与代价，却拒绝让别人替她给一生下结论；她曾在采访中把这首歌的核心概括为：最近她忽然意识到，自己是一个幸存者。放在复出专辑里，这既是自传，也是宣言——她回来不是怀旧，而是继续唱。",
    "key_line_original": "that I'm a survivor",
    "key_line_zh": "我是一个幸存者。",
    "listening_note_zh": "留意副歌里“幸存者”三字唱得并不悲壮，更像平静地确认事实。",
    "sources": [
      "https://en.wikipedia.org/wiki/Recently_(album)",
      "https://www.davegott.com/music/artist/joan_baez/index.html",
      "https://folking.com/tag/joan-baez/page/4/"
    ],
    "verse_sections": [
      {
        "label_zh": "主题一·回望",
        "meaning_zh": "她回望自己走过的年代：运动、婚姻、牢狱与分离都真实发生过，理想并非没有付出代价。"
      },
      {
        "label_zh": "主题二·回应改写者",
        "meaning_zh": "面对把六十年代写成幻灭故事的人——包括前夫的回忆录与八十年代的修正主义论调——她拒绝接受那种一笔勾销的叙述。"
      },
      {
        "label_zh": "主题三·幸存者",
        "meaning_zh": "落点不是胜利宣言，而是确认：她活了下来，声音还在，仍要继续唱下去。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 合辑页，兜底）",
      "url": "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845",
      "provider": "Apple Music",
      "version": "Joan Baez 版（收于 The Complete Gold Castle Masters）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为合辑页兜底，请在合辑内点开本曲查看歌词。"
    }
  },
  "recently::Asimbonanga": {
    "album": "Recently",
    "album_year": 1987,
    "title": "Asimbonanga",
    "category": "C",
    "songwriters": [
      "Johnny Clegg"
    ],
    "language": "zu/en",
    "theme_zh": "祖鲁语副歌反复唱“我们还没见到他”——曼德拉仍在狱中，人民隔海望着罗本岛。",
    "interpretation_zh": "Johnny Clegg与Savuka1986年先以单曲、1987年收入《Third World Child》的反种族隔离歌曲。祖鲁语“Asimbonanga”意为“我们还没见到他”，指当时仍被囚禁的曼德拉；歌中还点名史蒂夫·比科、Victoria Mxenge与Neil Aggett等已逝的反种族隔离者。英文主歌写冰冷的海与灰色的天：人人都是孤岛，直到有一天渡过燃烧的水。贝兹用祖鲁语唱副歌，此曲为她赢得格莱美最佳当代民谣录音提名，也是全碟的政治心脏。",
    "key_line_original": "Asimbonanga",
    "key_line_zh": "我们还没见到他。",
    "listening_note_zh": "听祖鲁语副歌的合唱感：它不是独唱的抒情，而是一群人在点名等待。",
    "sources": [
      "https://en.wikipedia.org/wiki/Asimbonanga",
      "https://en.wikipedia.org/wiki/Recently_(album)",
      "https://music.apple.com/cv/song/asimbonanga-mandela/1616159172"
    ],
    "verse_sections": [
      {
        "label_zh": "副歌·我们还没见到他",
        "meaning_zh": "祖鲁语副歌反复呼唤曼德拉的名字：我们还没见到他，在他所在的地方、在他被关押的地方——缺席本身就是控诉。"
      },
      {
        "label_zh": "第一节·孤岛",
        "meaning_zh": "海是冷的，天是灰的，隔着海湾望向岛屿；我们所有人都是孤岛，直到有一天渡过燃烧的水，彼此相连。"
      },
      {
        "label_zh": "第二节·海鸥与距离",
        "meaning_zh": "海鸥掠过海面，歌者梦见打破沉默，却问：谁有词语能弥合你我之间的距离？"
      },
      {
        "label_zh": "结尾·点名逝者",
        "meaning_zh": "歌中逐一点名比科等已逝者，仍用同一句“我们还没见到我们的兄弟/姐妹”，最后呼喊：我们何时才能抵达目的地？"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music，原唱版）",
      "url": "https://music.apple.com/cv/song/asimbonanga-mandela/1616159172",
      "provider": "Apple Music",
      "version": "Johnny Clegg & Savuka 原唱版",
      "language": "zu/en",
      "notes": "未找到可信的琼·贝兹版单曲歌词页，改链原唱版（祖鲁语/英文）。已打开核实标题与演唱者。"
    }
  },
  "recently::The Moon Is a Harsh Mistress": {
    "album": "Recently",
    "album_year": 1987,
    "title": "The Moon Is a Harsh Mistress",
    "category": "C",
    "songwriters": [
      "Jimmy Webb"
    ],
    "language": "en",
    "theme_zh": "月亮如一位严苛的情人：看似金黄温暖，靠近了才知寒冷，难以真正拥有。",
    "interpretation_zh": "Jimmy Webb借用Robert A. Heinlein1966年科幻小说的书名写成这首歌，内容却与科幻无关，是一首关于可望而不可即之爱的歌。Joe Cocker1974年首录，Glen Campbell、Judy Collins、Linda Ronstadt都唱过，成为从未打榜却广为翻唱的标准曲。全曲三节加尾声，第三节转调，情绪随之坠落。贝兹在政治歌曲之间放进这首纯粹的情歌，像提醒听者：她首先是一个歌手，月光下也有私人的寒冷。",
    "key_line_original": "The moon's a harsh mistress",
    "key_line_zh": "月亮是一位严苛的情人。",
    "listening_note_zh": "听第三节的转调，歌声像从她的眼中、心中一层层跌落。",
    "sources": [
      "https://en.wikipedia.org/wiki/The_Moon_Is_a_Harsh_Mistress_(song)",
      "https://www.udiscovermusic.com/stories/songs-about-the-moon-20-essential-tracks/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·金黄而寒冷",
        "meaning_zh": "她在天上飞翔，金帆掠过天空，近得仿佛伸手可触，却要小心；她看似温暖如金，月亮却可以冷得刺骨。"
      },
      {
        "label_zh": "第二节·黑暗降临",
        "meaning_zh": "曾经阳光明媚，月亮如幻影从群山与松林间升起，随后黑暗落下；爱她，是一件很难做好的事。"
      },
      {
        "label_zh": "第三节·跌落",
        "meaning_zh": "歌者从她的眼中跌出、从她的心中跌出，摔倒在地、错过了自己的起点，独自一再坠落。"
      },
      {
        "label_zh": "尾声·石头的天空",
        "meaning_zh": "月亮是严苛的情人，天空如石头般坚硬；她难以被任何人真正拥有。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 合辑页，兜底）",
      "url": "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845",
      "provider": "Apple Music",
      "version": "Joan Baez 版（收于 The Complete Gold Castle Masters）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为合辑页兜底，请在合辑内点开本曲查看歌词。"
    }
  },
  "recently::James & the Gang": {
    "album": "Recently",
    "album_year": 1987,
    "title": "James & the Gang",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "母亲写给十八岁儿子的歌：他曾跟James一伙人放浪形骸，她伸手相劝，也承认自己十六岁时同样疯狂过。",
    "interpretation_zh": "这是贝兹的另一首原创，写的不是Jesse Jackson，而是她的儿子Gabe。八十年代Gabe还是少年时，结交了本地青年James一伙，抽大麻、喝酒、辍学漂泊；贝兹常年在外巡演，自认陪伴不够。她在歌里劝儿子告别夏天的浪荡朋友，戏谑地提到Belushi的电影与Grateful Dead，又坦白自己十六岁时也曾坐在哈雷摩托后座上飞驰。责备里全是理解：她怕的不是儿子叛逆，而是他把青春耗在别人的人生里。",
    "key_line_original": "You and James and the gang",
    "key_line_zh": "你、James和那一伙人。",
    "listening_note_zh": "听副歌把少年时光唱得像圣经故事，母亲的忧虑藏在幽默后面。",
    "sources": [
      "https://www.elsewhere.co.nz/fromthevaults/7928/joan-baez-james-and-the-gang-1987/",
      "https://folking.com/tag/joan-baez/page/4/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·夏末告别",
        "meaning_zh": "母亲问儿子能否找到另一颗星星去梦想：夏天将尽，该向那些十六岁时共享梦想的浪荡朋友与恋人告别了。"
      },
      {
        "label_zh": "副歌·荣耀的沙滩",
        "meaning_zh": "回想他与James一伙走在“荣耀的沙滩”上，那时他们像一个了不起的故事，头发与眼神都带着神秘色彩。"
      },
      {
        "label_zh": "第二节·幻象与星星",
        "meaning_zh": "当幻象都握在掌心、极限只有天空与流沙时，他以为这个夏天会被永远铭记；母亲借儿歌发问：你可曾想过自己是谁？"
      },
      {
        "label_zh": "结尾·母亲的十六岁",
        "meaning_zh": "她哄孩子般坦白：妈妈十六岁时也曾坐在哈雷摩托后座，男友一边喊着耶稣一边飙车——她懂那种疯狂，所以才劝他。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 合辑页，兜底）",
      "url": "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845",
      "provider": "Apple Music",
      "version": "Joan Baez 版（收于 The Complete Gold Castle Masters）",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为合辑页兜底，请在合辑内点开本曲查看歌词。"
    }
  },
  "recently::Let Us Break Bread Together/Freedom": {
    "album": "Recently",
    "album_year": 1987,
    "title": "Let Us Break Bread Together/Freedom",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "两首传统灵歌串联：跪下掰饼、求主怜悯，转入宁死不做奴隶的自由宣言。",
    "interpretation_zh": "全碟最长的一曲，把圣餐灵歌与自由之歌接在一起：前半是跪姿的谦卑祈祷——掰饼、饮酒、赞美，脸朝着初升的太阳求怜悯；后半陡然转为不屈的宣言，宁可进坟墓也不做奴隶。贝兹1963年就在华盛顿大游行唱过《Oh Freedom》，二十四年后与福音合唱团重唱，等于把民权运动的记忆带进反种族隔离的专辑里：美国的自由账，南非的自由账，是同一本账。合唱的层层推进让这首串联成为全碟的情感枢纽，前后两半的政治歌曲都被它照亮。",
    "key_line_original": "Let us break bread together",
    "key_line_zh": "让我们一同掰饼。",
    "listening_note_zh": "听转折处：祈祷的跪姿如何变成站立的宣言，合唱团把气势推满。",
    "sources": [
      "https://en.wikipedia.org/wiki/Let_us_break_bread_together",
      "https://en.wikipedia.org/wiki/Oh_Freedom",
      "https://www.deepriver.site/spirituals/oh-freedom",
      "https://www.alanabrahams.com/joanbaez"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "两首都是非裔美国人传统灵歌。《Let Us Break Bread Together》作者佚名，源于南卡罗来纳沿海Gullah-Geechee文化，1925年已有刊本，1926年收入《The Second Book of Negro Spirituals》后广传；有说法认为它曾是奴隶秘密聚会的暗号歌。《Oh Freedom》源于灵歌《Before I'd Be a Slave》，内战后成形，二十世纪成为民权运动之歌；贝兹1963年在华盛顿大游行上唱过它。本碟版本有福音合唱团参与，气势如教堂现场。",
      "verse_selection_note_zh": "以下按传统文本中常唱的节次翻译：前半三节（掰饼、饮酒、赞美），后半《Oh Freedom》以“自由”起头，再唱不再呻吟、不再哭泣、将有歌唱与欢呼。贝兹的编曲、节次选择与重复方式可能与此不同，不声称与录音逐字完全一致。底层传统文本已入公有领域。",
      "source_url": "https://en.wikipedia.org/wiki/Let_us_break_bread_together",
      "sections": [
        {
          "heading_zh": "前半·第一节（掰饼）",
          "lines": [
            {
              "original": "Let us break bread together on our knees",
              "zh": "让我们跪下，一同掰饼，"
            },
            {
              "original": "Let us break bread together on our knees",
              "zh": "让我们跪下，一同掰饼；"
            },
            {
              "original": "When I fall on my knees with my face to the rising sun",
              "zh": "当我跪下，脸朝着初升的太阳，"
            },
            {
              "original": "O Lord, have mercy on me",
              "zh": "主啊，求你怜悯我。"
            }
          ]
        },
        {
          "heading_zh": "前半·第二节（饮酒）",
          "lines": [
            {
              "original": "Let us drink wine together on our knees",
              "zh": "让我们跪下，一同饮酒，"
            },
            {
              "original": "Let us drink wine together on our knees",
              "zh": "让我们跪下，一同饮酒；"
            },
            {
              "original": "When I fall on my knees with my face to the rising sun",
              "zh": "当我跪下，脸朝着初升的太阳，"
            },
            {
              "original": "O Lord, have mercy on me",
              "zh": "主啊，求你怜悯我。"
            }
          ]
        },
        {
          "heading_zh": "前半·第三节（赞美）",
          "lines": [
            {
              "original": "Let us praise God together on our knees",
              "zh": "让我们跪下，一同赞美上帝，"
            },
            {
              "original": "Let us praise God together on our knees",
              "zh": "让我们跪下，一同赞美上帝；"
            },
            {
              "original": "When I fall on my knees with my face to the rising sun",
              "zh": "当我跪下，脸朝着初升的太阳，"
            },
            {
              "original": "O Lord, have mercy on me",
              "zh": "主啊，求你怜悯我。"
            }
          ]
        },
        {
          "heading_zh": "后半·Oh Freedom（自由）",
          "lines": [
            {
              "original": "Oh freedom, oh freedom",
              "zh": "哦，自由，哦，自由，"
            },
            {
              "original": "Oh freedom over me",
              "zh": "哦，自由临到我；"
            },
            {
              "original": "And before I'd be a slave",
              "zh": "我宁可不做奴隶，"
            },
            {
              "original": "I'll be buried in my grave",
              "zh": "宁可被埋进坟墓，"
            },
            {
              "original": "And go home to my Lord and be free",
              "zh": "回到我主那里，得自由。"
            }
          ]
        },
        {
          "heading_zh": "后半·不再呻吟",
          "lines": [
            {
              "original": "No more moaning, no more moaning",
              "zh": "不再呻吟，不再呻吟，"
            },
            {
              "original": "No more moaning over me",
              "zh": "不再有呻吟临到我；"
            },
            {
              "original": "And before I'd be a slave",
              "zh": "我宁可不做奴隶，"
            },
            {
              "original": "I'll be buried in my grave",
              "zh": "宁可被埋进坟墓，"
            },
            {
              "original": "And go home to my Lord and be free",
              "zh": "回到我主那里，得自由。"
            }
          ]
        },
        {
          "heading_zh": "后半·不再哭泣",
          "lines": [
            {
              "original": "No more weeping, no more weeping",
              "zh": "不再哭泣，不再哭泣，"
            },
            {
              "original": "No more weeping over me",
              "zh": "不再有哭泣临到我；"
            },
            {
              "original": "And before I'd be a slave",
              "zh": "我宁可不做奴隶，"
            },
            {
              "original": "I'll be buried in my grave",
              "zh": "宁可被埋进坟墓，"
            },
            {
              "original": "And go home to my Lord and be free",
              "zh": "回到我主那里，得自由。"
            }
          ]
        },
        {
          "heading_zh": "后半·将有歌唱",
          "lines": [
            {
              "original": "There'll be singing, there'll be singing",
              "zh": "将有歌唱，将有歌唱，"
            },
            {
              "original": "There'll be singing over me",
              "zh": "将有歌声临到我；"
            },
            {
              "original": "And before I'd be a slave",
              "zh": "我宁可不做奴隶，"
            },
            {
              "original": "I'll be buried in my grave",
              "zh": "宁可被埋进坟墓，"
            },
            {
              "original": "And go home to my Lord and be free",
              "zh": "回到我主那里，得自由。"
            }
          ]
        },
        {
          "heading_zh": "后半·将有欢呼",
          "lines": [
            {
              "original": "There'll be shouting, there'll be shouting",
              "zh": "将有欢呼，将有欢呼，"
            },
            {
              "original": "There'll be shouting over me",
              "zh": "将有欢呼临到我；"
            },
            {
              "original": "And before I'd be a slave",
              "zh": "我宁可不做奴隶，"
            },
            {
              "original": "I'll be buried in my grave",
              "zh": "宁可被埋进坟墓，"
            },
            {
              "original": "And go home to my Lord and be free",
              "zh": "回到我主那里，得自由。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "recently::MLK": {
    "album": "Recently",
    "album_year": 1987,
    "title": "MLK",
    "category": "C",
    "songwriters": [
      "Bono",
      "The Edge",
      "Larry Mullen Jr.",
      "Adam Clayton"
    ],
    "language": "en",
    "theme_zh": "U2为马丁·路德·金写的摇篮曲式悼歌：睡吧，愿你的梦想实现，雨落下来也无妨。",
    "interpretation_zh": "U2在1984年《The Unforgettable Fire》结尾放了这首短歌，与同碟《Pride (In the Name of Love)》同为致敬马丁·路德·金之作。歌词极简，近乎无词：同一段祝愿重复两遍，中间是哼唱，伴奏只有持续的低鸣。贝兹把它接在灵歌串联之后，效果像教堂散场后的低声祷告——金博士的“梦想”一词被轻轻放回摇篮里。她唱得克制，不煽情，让悼念停留在祝福而非口号。",
    "key_line_original": "may your dreams be realized",
    "key_line_zh": "愿你的梦想实现。",
    "listening_note_zh": "全曲只有一段话重复，听她如何在第二次重复时把语气放得更轻。",
    "sources": [
      "https://en.wikipedia.org/wiki/MLK_(song)",
      "https://www.shazam.com/song/1815628400/mlk"
    ],
    "verse_sections": [
      {
        "label_zh": "结构·一段祝愿",
        "meaning_zh": "全曲歌词极短：先祝对方今夜安睡、梦想实现，再说若雷雨云带来雨，就让雨落下吧——顺服中带着祝福。"
      },
      {
        "label_zh": "重复与哼唱",
        "meaning_zh": "同一段祝愿重复一遍，中间穿插无词哼唱与“就这样吧”的叹息，伴奏如持续低鸣，近乎摇篮曲。"
      },
      {
        "label_zh": "意义·给金的摇篮曲",
        "meaning_zh": "标题MLK即马丁·路德·金姓名缩写；不写刺杀、不写演讲，只祝他安睡、梦想成真，悼念因此格外温柔。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，琼·贝兹版）",
      "url": "https://www.shazam.com/song/1815628400/mlk",
      "provider": "Shazam",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": "已打开核实：标题、演唱者、词曲作者与完整歌词对应；页面所示为再版合辑收录同一录音。"
    }
  },
  "recently::Do Right Woman, Do Right Man": {
    "album": "Recently",
    "album_year": 1987,
    "title": "Do Right Woman, Do Right Man",
    "category": "C",
    "songwriters": [
      "Dan Penn",
      "Chips Moman"
    ],
    "language": "en",
    "theme_zh": "女人要求对等的尊重：想要一个全天做对事的女人，先做一个整夜做对事的男人。",
    "interpretation_zh": "Dan Penn与Chips Moman在孟菲斯写成的灵魂乐经典，Aretha Franklin1967年在Muscle Shoals录制、作为单曲B面发行，后来也成乡村热门。歌词把两性关系写成对等契约：女人也是血肉之躯，不是玩物；被理所当然地对待会让意志变弱、诱惑成群。制作人回忆，贝兹是洗澡时哼唱被他听见，才临时决定录下并以清唱开场。她早在1971年就唱过这首歌，1987年重唱，嗓音更沉，理直气壮。",
    "key_line_original": "A woman's only human",
    "key_line_zh": "女人也只是凡人。",
    "listening_note_zh": "听开头的清唱如何一句句立起规矩，再让乐队进来。",
    "sources": [
      "https://nashvillesongwritersfoundation.com/Site/inductee?entry_id=7759",
      "https://www.alanabrahams.com/joanbaez",
      "https://www.shazam.com/song/712071075/do-right-woman-do-right-man"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·不要理所当然",
        "meaning_zh": "她说：把我放在心上，我便全心爱你，没人能让我做错事；但若把我视为理所当然、让爱无从显现，意志就会变弱，诱惑成群而来。"
      },
      {
        "label_zh": "副歌·对等的契约",
        "meaning_zh": "女人也只是凡人，不是玩物，是和男人一样的血肉之躯；想要一个全天做对事的女人，你得先做一个整夜做对事的男人。"
      },
      {
        "label_zh": "第二节·尊重",
        "meaning_zh": "都说这是男人的世界，但她无法从自己身上得到证明；只要两人在一起，就请给她一点尊重。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，琼·贝兹版）",
      "url": "https://www.shazam.com/song/712071075/do-right-woman-do-right-man",
      "provider": "Shazam",
      "version": "Joan Baez 版（1971年 Carry It On 收录）",
      "language": "en",
      "notes": "已打开核实完整歌词与词曲作者；此为贝兹较早版本，歌词与1987年版基本一致，标注清楚以免混淆。"
    }
  },
  "recently::Biko": {
    "album": "Recently",
    "album_year": 1987,
    "title": "Biko",
    "category": "C",
    "songwriters": [
      "Peter Gabriel"
    ],
    "language": "en/xh",
    "theme_zh": "悼念1977年死于南非警方拘押的史蒂夫·比科：你可以吹灭蜡烛，却吹不灭火焰。",
    "interpretation_zh": "Peter Gabriel在新闻里得知黑人意识运动领袖史蒂夫·比科1977年9月死于伊丽莎白港警方拘押后写下此歌，1980年发行。歌词如新闻播报般冷静：天气晴好，一切如常，在619号警务室；副歌反复呼唤他的名字，穿插科萨语葬礼吟唱。贝兹以此收尾全碟，并加入风笛声，与开场的反战歌、中间的曼德拉之歌构成完整的反种族隔离叙事。最后一句是警告：全世界的眼睛都在看着。",
    "key_line_original": "You can blow out a candle",
    "key_line_zh": "你可以吹灭一支蜡烛。",
    "listening_note_zh": "听结尾的风笛与反复呼唤，葬礼感与警告感同时达到顶点。",
    "sources": [
      "https://petergabriel.com/video/peter-gabriel-biko/",
      "https://en.wikipedia.org/wiki/Recently_(album)",
      "https://www.alanabrahams.com/joanbaez"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·619号警务室",
        "meaning_zh": "1977年9月，伊丽莎白港天气晴好，一切照常——在619号警务室里，比科死了。冷静的播报语气让暴行更刺耳。"
      },
      {
        "label_zh": "副歌·呼唤名字",
        "meaning_zh": "副歌反复呼唤“比科”，穿插科萨语吟唱，宣告“那个人死了”——名字被一遍遍念出，不许被抹去。"
      },
      {
        "label_zh": "第二节·红色的梦",
        "meaning_zh": "歌者夜里无法入睡，只能梦见红色；外面的世界黑白分明，只有一种颜色死了。"
      },
      {
        "label_zh": "第三节·蜡烛与火焰",
        "meaning_zh": "你可以吹灭一支蜡烛，却吹不灭一场火；火焰一旦燃起，风只会把它吹得更高。"
      },
      {
        "label_zh": "结尾·世界的眼睛",
        "meaning_zh": "全世界的眼睛都在注视着——这是给种族隔离政权的警告，也是全碟的最后一句话。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Peter Gabriel 官方站，原唱版）",
      "url": "https://petergabriel.com/video/peter-gabriel-biko/",
      "provider": "PeterGabriel.com",
      "version": "Peter Gabriel 原唱版",
      "language": "en/xh",
      "notes": "官方页面含完整歌词，已打开核实；歌词与琼版基本一致。"
    }
  },
  "speaking-of-dreams::China": {
    "album": "Speaking of Dreams",
    "album_year": 1989,
    "title": "China",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "为 1989 年天安门广场抗议与镇压而写的悼念与抗议之歌。",
    "interpretation_zh": "这是 Baez 少数直面当下时事的自作曲，专辑也题献给天安门广场的学生。她以五月的花、湖雾与田野的安宁对照六月的黑暗与坦克，把年轻抗议者写成百花的后代；结尾不止于哀悼，而是把他们的勇气交给下一代，化作反复的自由呼喊。听时请留意季节意象如何一步步由春转入没有夏天的秋。这也是她把新闻现场写成诗的代表作，愤怒与克制并存，值得中国听众细听其立场与情感。细听编曲与人声的对照。",
    "key_line_original": "China shall be free",
    "key_line_zh": "中国终将自由",
    "listening_note_zh": "开场即全碟的政治宣言；西方摇滚编曲里带一点东方五声音阶色彩，副歌的重复如游行口号。",
    "sources": [
      "https://en.wikipedia.org/wiki/Speaking_of_Dreams",
      "https://somethingelsereviews.com/2017/12/01/joan-baez-gimme-five/",
      "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节：五月",
        "meaning_zh": "五月光辉中，年轻人如百花的后代走上广场，笑容与同心让抗议起初充满希望。"
      },
      {
        "label_zh": "第二节：阴影逼近",
        "meaning_zh": "田野湖泊依旧宁静，权力中心却暗流涌动；古老忠臣的精神仿佛在年轻领袖身上复活，统治者背靠墙壁。"
      },
      {
        "label_zh": "副歌：没有夏天",
        "meaning_zh": "北京的春天仿佛直接坠入秋天，夏天被夺走，广场上空升起黑色的太阳。"
      },
      {
        "label_zh": "第三节：六月",
        "meaning_zh": "六月月暗之夜，许多人倒下，如玫瑰花瓣落在残酷的骤雨里，举国与广场同泣。"
      },
      {
        "label_zh": "尾声：交给下一代",
        "meaning_zh": "她提到独自站在坦克前的人影，又对自己的儿子说：这一代已有广场上的彩虹战士作榜样，随后反复呼喊自由。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Apple Music 合辑《The Complete Gold Castle Masters》中的《China》（兜底链接）",
      "url": "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845",
      "provider": "Apple Music",
      "version": "Joan Baez 版，收录于 2017 年 Gold Castle 合辑；非单曲歌词页",
      "language": "en",
      "notes": "未找到可信的 Shazam/Apple 单曲歌词页、Musixmatch 或 Genius 页；此为合辑页兜底，请在合辑内选该曲，歌词是否在 App 内显示因地区/订阅而异。已打开核对合辑名与艺人。"
    }
  },
  "speaking-of-dreams::Warriors of the Sun": {
    "album": "Speaking of Dreams",
    "album_year": 1989,
    "title": "Warriors of the Sun",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "非暴力行动者以太阳战士自况，在核威胁与生态危机中仍选择照护世界。",
    "interpretation_zh": "此歌早先出现在现场专辑《Live Europe '83》，到本碟歌词有所改写，日后与该现场版重复时可复用本条但须注意版本差异。Baez 受马丁·路德·金演讲启发，把抗争写成喂饱饥者、照料病人、扶持疲弱者的日常行动；雷鬼节奏让沉重主题带上行进的暖意。歌中孟菲斯的黑天使指金，鲸与绿色和平一段则把和平扩展到生态。它与开场曲构成一对：一个哀悼死者，一个召唤生者继续行动。",
    "key_line_original": "We are the Warriors of the Sun",
    "key_line_zh": "我们是太阳的战士",
    "listening_note_zh": "雷鬼律动与和声把宣言唱成集体合唱；与《China》连听，是从哀悼转向行动。",
    "sources": [
      "https://en.wikipedia.org/wiki/Speaking_of_Dreams",
      "https://en.wikipedia.org/wiki/Live_Europe_'83",
      "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845"
    ],
    "verse_sections": [
      {
        "label_zh": "主题一：自报家门",
        "meaning_zh": "歌者与同伴自称太阳的战士，承认这条路近乎疯狂、也许是最后一程，仍不退场。"
      },
      {
        "label_zh": "主题二：核火警告",
        "meaning_zh": "若世人忽视警告、任战火再临，八十年代的孩子可能化为灰烬而非长大成人。"
      },
      {
        "label_zh": "主题三：照护即战斗",
        "meaning_zh": "他们会在饥饿、疾病与黑夜最深时出现，搀扶无助、绝望与疲惫的人。"
      },
      {
        "label_zh": "主题四：金的榜样",
        "meaning_zh": "孟菲斯的黑天使曾以真理行走、登上山巅，教人问我能为你做什么。"
      },
      {
        "label_zh": "主题五：海的战士",
        "meaning_zh": "鲸比人更懂海洋，人却在陆地上杀戮一切；有些人因此成为守护海洋的绿色和平战士。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Apple Music 合辑《The Complete Gold Castle Masters》中的《Warriors of the Sun》（兜底链接）",
      "url": "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845",
      "provider": "Apple Music",
      "version": "Joan Baez 版，收录于 2017 年 Gold Castle 合辑；非单曲歌词页",
      "language": "en",
      "notes": "未找到可信的 Shazam/Apple 单曲歌词页、Musixmatch 或 Genius 页；此为合辑页兜底，请在合辑内选该曲，歌词是否在 App 内显示因地区/订阅而异。已打开核对合辑名与艺人。"
    }
  },
  "speaking-of-dreams::Carrickfergus": {
    "album": "Speaking of Dreams",
    "album_year": 1989,
    "title": "Carrickfergus",
    "category": "D",
    "songwriters": [
      "Traditional",
      "Alan Connaught"
    ],
    "language": "en",
    "theme_zh": "爱尔兰民歌里，漂泊者隔着宽海思念故乡与爱人，终以酒与衰病自嘲收尾。",
    "interpretation_zh": "此歌根源传统，却不能简单视为公版：现代通行版本与 Dominic Behan 1960 年代的整理有关，他称从演员 Peter O'Toole 学来首尾两段、自己补了中段，源头与词句讹传仍有争议；本碟署名 Traditional 与 Alan Connaught，另有资料作 Paddy Moloney/Van Morrison，故按 D 类以受保护作品同等对待。竖琴式伴奏下，思乡、求渡与酗酒衰颓层层叠加，叙事并不完全连贯，正是民歌流传的痕迹。",
    "key_line_original": "I wish I was in Carrickfergus",
    "key_line_zh": "我愿身在卡里克弗格斯",
    "listening_note_zh": "慢板如挽歌；地名 Ballygran/Ballygrand 等拼写与含义各版本不一，听意境即可。",
    "sources": [
      "https://en.wikipedia.org/wiki/Speaking_of_Dreams",
      "https://en.wikipedia.org/wiki/Carrickfergus_(song)",
      "https://www.irishmusicdaily.com/carrickfergus",
      "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节：隔海相望",
        "meaning_zh": "歌者愿回到北爱尔兰的卡里克弗格斯，愿游过最深的海洋去找爱人；但海太宽、又无翅膀，只盼有船夫渡他过去。"
      },
      {
        "label_zh": "第二节：童年与故乡",
        "meaning_zh": "童年回忆带来悲伤反省：他愿以金银供养爱人，话锋却转到不喝一杯便不再唱。"
      },
      {
        "label_zh": "第三节：Kilkenny 与衰颓",
        "meaning_zh": "歌中提到 Kilkenny 如墨的黑色大理石，随后自承今日已醉、很少清醒，在城镇间漂泊，如今病弱、日子无多，请年轻人把他放下安息。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Apple Music 合辑《The Complete Gold Castle Masters》中的《Carrickfergus》（兜底链接）",
      "url": "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845",
      "provider": "Apple Music",
      "version": "Joan Baez 版，收录于 2017 年 Gold Castle 合辑；非单曲歌词页",
      "language": "en",
      "notes": "未找到可信的 Shazam/Apple 单曲歌词页、Musixmatch 或 Genius 页；此为合辑页兜底，请在合辑内选该曲，歌词是否在 App 内显示因地区/订阅而异。已打开核对合辑名与艺人。"
    }
  },
  "speaking-of-dreams::Hand to Mouth": {
    "album": "Speaking of Dreams",
    "album_year": 1989,
    "title": "Hand to Mouth",
    "category": "C",
    "songwriters": [
      "George Michael"
    ],
    "language": "en",
    "theme_zh": "乔治·迈克尔笔下的美国梦破产者：暴力、贫困与空洞的信仰。",
    "interpretation_zh": "原曲出自 George Michael 1987 年《Faith》，是他写英美社会现实的阴暗一页。Baez 以更具打击感、第三人称的唱法翻唱：持枪青年 Jimmy、被迫卖身又不忍孩子受苦的年轻母亲，两个小人物故事之后，副歌质问美国的诸神——他们什么都不信，祈祷者只能空着双手。标题意为勉强糊口、朝不保夕。放在爱尔兰民歌之后，美国的贫困与暴力显得格外刺耳。细听编曲与人声的对照。",
    "key_line_original": "the gods believe in nothing",
    "key_line_zh": "那些神什么都不信",
    "listening_note_zh": "流行旋律包裹社会批判；注意 Baez 把原曲的性感律动改成冷峻叙事。",
    "sources": [
      "https://en.wikipedia.org/wiki/Speaking_of_Dreams",
      "https://en.wikipedia.org/wiki/Hand_to_Mouth_(song)",
      "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节：Jimmy",
        "meaning_zh": "一无所有的 Jimmy 靠一把枪与电影式台词给自己立名，最终开枪伤人，暴力成了他唯一的出路。"
      },
      {
        "label_zh": "第二节：年轻母亲",
        "meaning_zh": "深爱孩子的年轻女子不忍看女儿在贫困中长大，作出绝望抉择；歌词以克制笔法写生存逼迫。"
      },
      {
        "label_zh": "副歌：美国的诸神",
        "meaning_zh": "歌者曾相信自由之地与它的诸神，却发现诸神什么都不信，只能空手祈祷、盼有一天被看见。"
      },
      {
        "label_zh": "尾声：新一代",
        "meaning_zh": "众人谈论新一代、催人上车免得被抛下，底层者仍在原地等待被社会看见。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Apple Music 合辑《The Complete Gold Castle Masters》中的《Hand to Mouth》（兜底链接）",
      "url": "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845",
      "provider": "Apple Music",
      "version": "Joan Baez 版，收录于 2017 年 Gold Castle 合辑；非单曲歌词页",
      "language": "en",
      "notes": "未找到可信的 Shazam/Apple 单曲歌词页、Musixmatch 或 Genius 页；此为合辑页兜底，请在合辑内选该曲，歌词是否在 App 内显示因地区/订阅而异。已打开核对合辑名与艺人。"
    }
  },
  "speaking-of-dreams::Speaking of Dreams": {
    "album": "Speaking of Dreams",
    "album_year": 1989,
    "title": "Speaking of Dreams",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "巴黎雨后与年轻恋人的梦境：年龄、世界与现实的界线都被爱情抹去。",
    "interpretation_zh": "标题曲是 Baez 在钢琴上写成、次年填词的自传式情歌，写给一位年轻的法国恋人。巴黎街道、丽兹酒店的茶、高更的画、喀麦隆雨林与吉普赛歌声交织成梦；她自称红桃皇后与月亮之女，对方是春天的气息、她是陈年酒。Gene Page 的弦乐让全碟的政治锋芒在此化作柔光，也是她把音乐置于行动之前这一时期的标志。梦在这里不是逃避，而是中年女性坦然承认欲望与幸福的勇气。细听编曲与人声的对照。",
    "key_line_original": "I couldn't have dreamed you up",
    "key_line_zh": "我做梦也梦不出你这样的人",
    "listening_note_zh": "钢琴与弦乐的梦幻慢板；与开场两首对照听，能感到专辑个人与政治的两面。",
    "sources": [
      "https://www.alanabrahams.com/joanbaez",
      "https://en.wikipedia.org/wiki/Speaking_of_Dreams",
      "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节：巴黎雨后",
        "meaning_zh": "两人在雨后发亮的巴黎街头听 Gipsy Kings、在丽兹酒店穿靴子牛仔裤喝茶；她说自己做梦也想不到他闯入生活、唤醒沉睡的心魔。"
      },
      {
        "label_zh": "第二节：两个世界",
        "meaning_zh": "他出生时她的事业已开始；他童年在喀麦隆雨林、父亲是海军上校，她自称红桃皇后、月亮之女，年龄与出身都不成阻隔。"
      },
      {
        "label_zh": "第三节：高更的画",
        "meaning_zh": "两人看高更笔下的瀑布、火焰般的树与大溪地女子，但真正让她心停、让人生重启的是他而非画家。"
      },
      {
        "label_zh": "尾声：随风起舞",
        "meaning_zh": "若现实与梦的界线已消失，就带她去吉普赛人唱母亲歌谣的地方，系上彩带、迎风看她跳舞，再带她去雨林。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Apple Music 合辑《The Complete Gold Castle Masters》中的《Speaking of Dreams》（兜底链接）",
      "url": "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845",
      "provider": "Apple Music",
      "version": "Joan Baez 版，收录于 2017 年 Gold Castle 合辑；非单曲歌词页",
      "language": "en",
      "notes": "未找到可信的 Shazam/Apple 单曲歌词页、Musixmatch 或 Genius 页；此为合辑页兜底，请在合辑内选该曲，歌词是否在 App 内显示因地区/订阅而异。已打开核对合辑名与艺人。"
    }
  },
  "speaking-of-dreams::El Salvador": {
    "album": "Speaking of Dreams",
    "album_year": 1989,
    "title": "El Salvador",
    "category": "C",
    "songwriters": [
      "Gregory Copeland"
    ],
    "language": "en",
    "theme_zh": "与 Jackson Browne 合唱的萨尔瓦多抗议华尔兹：为消失者与抵抗者作证。",
    "interpretation_zh": "Greg Copeland 的歌写 1980 年代萨尔瓦多内战与中美洲危机，Baez 与 Jackson Browne 以缓慢华尔兹合唱。歌词把华沙、贝尔法斯特、尼加拉瓜与圣萨尔瓦多并置，指出压迫是全球性的；四位因办土地改革学校被枪杀的姐妹、山中被抓却不肯被统治的人，都是具体的控诉。副歌的 los compañeros（同志们）与 viva 是声援而非旁观。",
    "key_line_original": "viva El Salvador",
    "key_line_zh": "萨尔瓦多万岁",
    "listening_note_zh": "双人声部如守夜合唱；慢华尔兹与沉重题材的反差正是它的力量。",
    "sources": [
      "https://en.wikipedia.org/wiki/Speaking_of_Dreams",
      "https://glidemagazine.com/302163/song-premiere-greg-copeland-sprawls-out-with-feedback-laced-social-commentary-on-we-the-gathered/",
      "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节：宵禁之夜",
        "meaning_zh": "城市沉睡、月光苍白，人们抱着圣经上床；按周领饷的国民警卫队将在宵禁中与生于战争的同志们冲突，地点从华沙延展到圣萨尔瓦多。"
      },
      {
        "label_zh": "第二节：消失者",
        "meaning_zh": "过去的声音提醒珍惜坚强的心；报纸、秩序与恐惧充斥的日子里，歌者颂扬已埋葬者与消失的勇者，贝尔法斯特与圣萨尔瓦多相连。"
      },
      {
        "label_zh": "桥段：质问",
        "meaning_zh": "怎样才能让装聋作哑者听见？尼加拉瓜的遭遇又向听者说了什么？"
      },
      {
        "label_zh": "第三节：四姐妹与山中人",
        "meaning_zh": "想想因办土地改革学校被背后枪杀的四姐妹，想想山中被严酷对待却永不被统治的人，最后高呼萨尔瓦多万岁。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Apple Music 合辑《The Complete Gold Castle Masters》中的《El Salvador》（兜底链接）",
      "url": "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845",
      "provider": "Apple Music",
      "version": "Joan Baez 版，收录于 2017 年 Gold Castle 合辑；非单曲歌词页",
      "language": "en",
      "notes": "未找到可信的 Shazam/Apple 单曲歌词页、Musixmatch 或 Genius 页；此为合辑页兜底，请在合辑内选该曲，歌词是否在 App 内显示因地区/订阅而异。已打开核对合辑名与艺人。"
    }
  },
  "speaking-of-dreams::Rambler Gambler/Whispering Bells": {
    "album": "Speaking of Dreams",
    "album_year": 1989,
    "title": "Rambler Gambler/Whispering Bells",
    "category": "C",
    "songwriters": [
      "Traditional",
      "Clarence Quick",
      "Fred Lowry"
    ],
    "language": "en",
    "theme_zh": "美国西部流浪民歌与 1950 年代 doo-wop 情歌的拼接，由 Paul Simon 制作并合唱。",
    "interpretation_zh": "前半是传统西部歌《Rambler, Gambler》：离家远行者请不喜欢他的人离他远点，雨夜无月、马不能行，又忆起 Belton 与 Saline 的旧爱。后半转入 Del-Vikings 1957 年的《Whispering Bells》，低语的铃声请把爱人带回身边。Paul Simon 以南非音乐色彩的编曲把两首歌缝在一起，流浪的孤绝与情歌的盼归彼此映照。",
    "key_line_original": "I'm a rambler, I'm a gambler",
    "key_line_zh": "我是个流浪者，也是个赌徒",
    "listening_note_zh": "听拼接点：民歌的叙事如何滑入 doo-wop 的和声铃声；Simon 的吉他与和声是亮点。",
    "sources": [
      "https://en.wikipedia.org/wiki/Speaking_of_Dreams",
      "https://en.wikipedia.org/wiki/The_Rambling_Gambler",
      "https://en.wikipedia.org/wiki/Whispering_Bells_(song)",
      "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845"
    ],
    "verse_sections": [
      {
        "label_zh": "前半一：离家者",
        "meaning_zh": "歌者自报是流浪者与赌徒，远离家乡；不喜欢他的人大可不理他。"
      },
      {
        "label_zh": "前半二：雨夜与旧爱",
        "meaning_zh": "天黑下雨、月亮无光，马无法走夜路；他曾爱过 Belton 之花、Saline 之玫，女方父母反对，如今请她把他的名字从账簿上抹去。"
      },
      {
        "label_zh": "后半：低语的铃",
        "meaning_zh": "铃声或低或清地响着，歌者反复请求：把我的宝贝带回我身边。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Apple Music 合辑《The Complete Gold Castle Masters》中的《Rambler Gambler/Whispering Bells》（兜底链接）",
      "url": "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845",
      "provider": "Apple Music",
      "version": "Joan Baez 版，收录于 2017 年 Gold Castle 合辑；非单曲歌词页",
      "language": "en",
      "notes": "未找到可信的 Shazam/Apple 单曲歌词页、Musixmatch 或 Genius 页；此为合辑页兜底，请在合辑内选该曲，歌词是否在 App 内显示因地区/订阅而异。已打开核对合辑名与艺人。"
    }
  },
  "speaking-of-dreams::Fairfax County": {
    "album": "Speaking of Dreams",
    "album_year": 1989,
    "title": "Fairfax County",
    "category": "C",
    "songwriters": [
      "David Massengill"
    ],
    "language": "en",
    "theme_zh": "女子爱上拦路劫匪，私奔之夜爱泄露了秘密，劫匪被吊死在定情的橡树下。",
    "interpretation_zh": "David Massengill 的原创故事歌写得太像传统民歌，曾有乐队误标为 traditional，这正是它的魅力。叙事以女子口吻展开：劫匪抢钱却归还、约她私奔，她带嫁妆赴约起舞，警长却循踪而至。橡树既是定情之地也是刑场，首尾相同的哀叹把浪漫与残酷锁在一起；Baez 的原声吉他与曼陀林等伴奏保持民谣的质朴。女子始终不后悔这段爱，悲剧感正来自她的忠贞。细听编曲与人声的对照。",
    "key_line_original": "love betrays all secrets",
    "key_line_zh": "爱会泄露所有秘密",
    "listening_note_zh": "近六分钟的故事歌，适合完整听完；注意首尾呼应的哀叹句。",
    "sources": [
      "https://en.wikipedia.org/wiki/Speaking_of_Dreams",
      "https://en.wikipedia.org/wiki/David_Massengill",
      "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845"
    ],
    "verse_sections": [
      {
        "label_zh": "开场：哀叹",
        "meaning_zh": "她曾爱上一个亡命之徒，他偷走了她的心；自从被拆散，她数着时光。"
      },
      {
        "label_zh": "第一节：拦路相遇",
        "meaning_zh": "去 Fairfax County 的路上她遇见劫匪，交出钱财；他微笑归还钱、礼貌相约，橡树下短暂亲吻。"
      },
      {
        "label_zh": "第二节：私奔之约",
        "meaning_zh": "他承诺当夜在树下相会，逃往远岛成婚，从此自由生活、头上不再有悬赏。"
      },
      {
        "label_zh": "第三节：泄露与绞刑",
        "meaning_zh": "她带继承财产赴约，半月下起舞；爱泄露秘密，警长带人追来如猎犬扑狐，他咒骂众人，被吊死在定情的橡树上，她的哀求无人理会。"
      },
      {
        "label_zh": "尾声：回到哀叹",
        "meaning_zh": "歌回到开头的思念：爱过亡命之徒的人，只能继续数着分离的时光。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Apple Music 合辑《The Complete Gold Castle Masters》中的《Fairfax County》（兜底链接）",
      "url": "https://music.apple.com/us/album/the-complete-gold-castle-masters/1453152845",
      "provider": "Apple Music",
      "version": "Joan Baez 版，收录于 2017 年 Gold Castle 合辑；非单曲歌词页",
      "language": "en",
      "notes": "未找到可信的 Shazam/Apple 单曲歌词页、Musixmatch 或 Genius 页；此为合辑页兜底，请在合辑内选该曲，歌词是否在 App 内显示因地区/订阅而异。已打开核对合辑名与艺人。"
    }
  },
  "speaking-of-dreams::A Mi Manera (My Way)": {
    "album": "Speaking of Dreams",
    "album_year": 1989,
    "title": "A Mi Manera (My Way)",
    "category": "C",
    "songwriters": [
      "Claude François",
      "Jacques Revaux",
      "Gilles Thibaut",
      "Paul Anka (English)"
    ],
    "language": "es",
    "theme_zh": "与 Gipsy Kings 以 rumba flamenca 节奏唱西班牙语版：知道你不会来，便放手去活、去爱新的人。",
    "interpretation_zh": "须特别说明：Baez 与 Gipsy Kings 唱的并非通行的西班牙语《My Way》译词（临终回望一生那种），而是 Gipsy Kings 1987 年自有版本——歌词讲失恋者确知对方不会来，于是忘记、迎接新爱，在悲伤世界里以自己的方式活下去，更接近法语原曲《Comme d'habitude》的爱情主题。西班牙语词作者不详（有资料注 adapted by N. Reyes，另有数据库列作者未知），署名仍列法语原作者与 Paul Anka 英文版；勿与英文版混淆。她与 Nic Reyes 如乐队一员般欢快对唱。",
    "key_line_original": "Yo sé que no vendrás",
    "key_line_zh": "我知道你不会来",
    "listening_note_zh": "全碟最欢腾的收尾；拍手与吉他把失恋唱成庆典，注意它与英文《My Way》歌词完全不同。",
    "sources": [
      "https://www.alanabrahams.com/joanbaez",
      "https://en.wikipedia.org/wiki/Speaking_of_Dreams",
      "https://en.wikipedia.org/wiki/Comme_d%27habitude",
      "https://secondhandsongs.com/performance/4252/all"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节：你不会来",
        "meaning_zh": "我知道你不会来，所以要忘记你，离开去迎接一段新爱——那会更好，就像我自己的爱一样。"
      },
      {
        "label_zh": "副歌：放手去活",
        "meaning_zh": "在这个悲伤的世界里，放手、去生活，以我的方式。"
      },
      {
        "label_zh": "第二节：只想活下去",
        "meaning_zh": "我只想做我自己、别无所求；我会记住新爱，想忘记过去，想活下去，仅此而已——是的，以我的方式。"
      },
      {
        "label_zh": "尾声：重复与呼喊",
        "meaning_zh": "歌词与旋律重复推进，间以无词的吟唱与 my way 的呼喊，在欢腾节奏中收尾。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Apple Music：Gipsy Kings《A Mi Manera (Comme D'Habitude)》西班牙语歌词页（原版，非 Baez 版）",
      "url": "https://music.apple.com/ar/album/a-mi-manera-comme-dhabitude/1512944635?i=1512944831&uo=2",
      "provider": "Apple Music",
      "version": "Gipsy Kings 1987 年西班牙语原版，Baez 版与之同词同编曲取向",
      "language": "es",
      "notes": "已打开核对曲名、艺人与 1987 年份；Baez 与 Gipsy Kings 合唱版未找到可信单曲歌词页，此链接为同词西班牙语原版。注意勿用英文《My Way》歌词页替代。"
    }
  },
  "play-me-backwards::Play Me Backwards": {
    "album": "Play Me Backwards",
    "album_year": 1992,
    "title": "Play Me Backwards",
    "category": "C",
    "songwriters": [
      "Joan Baez",
      "Wally Wilson",
      "Kenny Greenberg"
    ],
    "language": "en",
    "theme_zh": "直面童年创伤，夺回被偷走的童年",
    "interpretation_zh": "标题借用“倒放唱片听隐藏讯息”的说法，歌者却说不必倒放、也不必下地狱，她的话已经足够清楚。歌曲以轻快打击乐托起沉重记忆：表面整齐的家庭照片之下，是儿童遭受侵害、呼喊无人回应的恐惧。她后来公开谈到这首歌关乎儿童权利与被夺走的童年。结尾不是报复，而是站出来说清真相、认领自己的过去。欢快的律动与痛苦内容形成反差，更显她拒绝再沉默的决心。这也是专辑最勇敢的开场，奠定了全碟回望与疗愈的基调。",
    "key_line_original": "Play me backwards",
    "key_line_zh": "把我倒放来听",
    "listening_note_zh": "Apple Music署名中另有Karan O'Connor参与创作；聆听时留意轻快节奏与沉重主题的对照。",
    "sources": [
      "https://en.wikipedia.org/wiki/Play_Me_Backwards",
      "https://music.apple.com/us/song/play-me-backwards/1443110526"
    ],
    "verse_sections": [
      {
        "label_zh": "副歌·不必倒放",
        "meaning_zh": "她说无需倒放歌曲才能懂她的意思，也无需亲历地狱才知道恶的滋味。"
      },
      {
        "label_zh": "第一节·褪色的全家福",
        "meaning_zh": "童年看似圣诞卡片般整齐温暖，她却怀疑那幅图景从出生起便开始褪色。"
      },
      {
        "label_zh": "第二节·黑暗仪式",
        "meaning_zh": "蜡烛、鼓声与令人窒息的场景接连出现，年幼的她寒冷无助、无处可逃。"
      },
      {
        "label_zh": "桥段与结尾·认领童年",
        "meaning_zh": "她追索记忆与证据，决意公开说出所知，把被夺走的童年重新认领回来。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music，Joan Baez 版）",
      "url": "https://music.apple.com/us/song/play-me-backwards/1443110526",
      "provider": "Apple Music",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": "已打开核对标题与艺人，搜索页显示该单曲页带歌词。"
    }
  },
  "play-me-backwards::Amsterdam": {
    "album": "Play Me Backwards",
    "album_year": 1992,
    "title": "Amsterdam",
    "category": "C",
    "songwriters": [
      "Janis Ian",
      "Buddy Mondlock"
    ],
    "language": "en",
    "theme_zh": "异乡一夜情后，记忆里只剩告别",
    "interpretation_zh": "这是一首极克制的告别歌。阿姆斯特丹并不被描绘成风景明信片，而由建筑上的阳光、窗边的闪光、碎石上的车轮声等碎片拼成；每件小事都指向一次短暂相遇。副歌反复想起对方的唇、眼睛与优雅的道别，却忽然点破那句告别并不真诚。琼·贝兹唱得平静，仿佛多年后路过旧地，伤口已经结痂，只剩细节仍会刺痛。城市名一再落下，像印章盖在一段无疾而终的关系上。短短三分钟里，她把一段感情的余温与凉意都唱尽了。",
    "key_line_original": "You lied… goodbye",
    "key_line_zh": "你说了谎……再见",
    "listening_note_zh": "Janis Ian官网歌词页注明“Joan Baez录制版”；她自己后来也收录了这首歌。",
    "sources": [
      "https://en.wikipedia.org/wiki/Play_Me_Backwards",
      "https://janisian.com/songs/amsterdam-2/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·城市碎片",
        "meaning_zh": "阳光、窗影与电影般的画面一闪而过，最后只凝结成地名阿姆斯特丹。"
      },
      {
        "label_zh": "副歌·记得与识破",
        "meaning_zh": "她记得亲吻与告别，却意识到对方的优雅道别里藏着谎言。"
      },
      {
        "label_zh": "第二节·房间余痕",
        "meaning_zh": "亚麻布上的香气、枕上的掌印、镜中蒸汽，都像幽灵般提醒她回头。"
      },
      {
        "label_zh": "结尾·独自离开",
        "meaning_zh": "恋人沉睡时她走出房门，心像坠落一样沉重，只剩反复的再见。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Janis Ian 官网）",
      "url": "https://janisian.com/songs/amsterdam-2/",
      "provider": "Janis Ian 官网",
      "version": "词作者官网页，注明 Joan Baez 录制版",
      "language": "en",
      "notes": "已打开核对标题与完整歌词。"
    }
  },
  "play-me-backwards::Isaac and Abraham": {
    "album": "Play Me Backwards",
    "album_year": 1992,
    "title": "Isaac and Abraham",
    "category": "C",
    "songwriters": [
      "Joan Baez",
      "Wally Wilson",
      "Kenny Greenberg"
    ],
    "language": "en",
    "theme_zh": "重述献子故事，质疑以信仰之名伤害孩子",
    "interpretation_zh": "歌曲取材于《圣经》中亚伯拉罕献祭以撒的故事，却把镜头对准父亲内心的声音与孩子的无辜。短短不到两分钟，鼓点与吟唱营造出古老而紧张的气氛。最动人的是改写：亚伯拉罕最终放下刀，并希望自己才是那个救下儿子的人；叙述没有确认命令来自上天，仿佛也在追问，所谓神谕会不会只是人心中的妄念。结尾祝福以撒的光永不熄灭，让故事从顺服的考验转为对生命的守护。它与开场曲遥相呼应，都在为孩子发声、拒绝伤害。",
    "key_line_original": "Never fade away",
    "key_line_zh": "永不熄灭",
    "listening_note_zh": "有学者指出歌中未明言声音来自外界，并把放过以撒归于亚伯拉罕本人。",
    "sources": [
      "https://en.wikipedia.org/wiki/Play_Me_Backwards",
      "https://human.libretexts.org/Bookshelves/Religious_Studies/The_Bible_and_Music_(McGrath)/02%3A_II._Texts/2.03%3A_Isaac_and_Family",
      "https://www.lyricsondemand.com/j/joanbaezlyrics/isaacabrahamlyrics.html"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·低语",
        "meaning_zh": "迦南地艰难，一个男人心中烦乱，听见低语催他献上祭品。"
      },
      {
        "label_zh": "第二节·上山",
        "meaning_zh": "父亲带独生子上山，信仰的考验临到，寒风渐起。"
      },
      {
        "label_zh": "第三节·天使不解",
        "meaning_zh": "父亲手握利刃，天使也不明白为何正直的孩子要死。"
      },
      {
        "label_zh": "结尾·放下刀",
        "meaning_zh": "亚伯拉罕放下刀，愿自己是救下儿子的人，并祝福他的光永存。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Lyrics On Demand，Joan Baez 版）",
      "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/isaacabrahamlyrics.html",
      "provider": "Lyrics On Demand",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": "已打开核对标题、艺人与歌词；该站为非官方转录，未找到更优先的官方/Shazam/Apple单曲/Musixmatch/Genius页，个别词句可能有转录误差。"
    }
  },
  "play-me-backwards::Stones in the Road": {
    "album": "Play Me Backwards",
    "album_year": 1992,
    "title": "Stones in the Road",
    "category": "C",
    "songwriters": [
      "Mary Chapin Carpenter"
    ],
    "language": "en",
    "theme_zh": "一代人的童年理想与成年后的妥协",
    "interpretation_zh": "Mary Chapin Carpenter写下美国战后一代的成长史：教室里晨间宣誓、为饥饿儿童而愧疚地吃完盘中餐，十岁时看载着哀悼的火车经过，又在电视上目睹城市燃烧。琼·贝兹1992年先唱红了它，Carpenter自己的版本到1994年才成为同名专辑的代表作。成年后，人们匆忙喝咖啡、爬职场阶梯，对街头困苦只掏一美元便避开目光。路上的石头曾如钻石闪光，后来只留下痕迹；那究竟是光点还是羞耻，歌者也不敢断言。",
    "key_line_original": "Stones in the road",
    "key_line_zh": "路上的石头",
    "listening_note_zh": "本曲为专辑首支单曲；词作者Mary Chapin Carpenter的自唱版收于1994年同名专辑。",
    "sources": [
      "https://en.wikipedia.org/wiki/Play_Me_Backwards",
      "https://music.apple.com/cv/song/stones-in-the-road/313292949"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·教室与餐桌",
        "meaning_zh": "孩子们宣誓、学习世界，又因想到饥饿儿童而内疚地吃完饭。"
      },
      {
        "label_zh": "副歌一·如钻石",
        "meaning_zh": "回家的路上，尘土中的石头曾像钻石一样闪亮。"
      },
      {
        "label_zh": "第二节·十岁那年",
        "meaning_zh": "她骑在父亲肩上看哀悼的火车，又从电视里看见城市动荡。"
      },
      {
        "label_zh": "第三节·成年生活",
        "meaning_zh": "如今人们忙于生计与地位，对困苦者匆匆施舍、回避目光。"
      },
      {
        "label_zh": "结尾·光或羞耻",
        "meaning_zh": "石头在车轮下飞溅、留下印记，她分不清那是光还是羞耻。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music，Mary Chapin Carpenter 版）",
      "url": "https://music.apple.com/cv/song/stones-in-the-road/313292949",
      "provider": "Apple Music",
      "version": "词作者 Mary Chapin Carpenter 1994 年版（Joan Baez 版更早）",
      "language": "en",
      "notes": "已打开核对标题、艺人与年份，搜索页显示带歌词；非 Joan Baez 版。"
    }
  },
  "play-me-backwards::Steal Across the Border": {
    "album": "Play Me Backwards",
    "album_year": 1992,
    "title": "Steal Across the Border",
    "category": "C",
    "songwriters": [
      "Ron Davies"
    ],
    "language": "en",
    "theme_zh": "为所爱之人放下骄傲，悄悄越过边界",
    "interpretation_zh": "这首墨西哥华尔兹般的小歌只有两段，却把承诺唱得极重。月光下，捧着蓝花束的姑娘在岸边祈祷，歌者提醒她小心所愿，因为愿望成真也可能改变一切。旧路消失、熟悉景象重排，人只能问自己如何继续。回答不是豪言壮语，而是放下全部骄傲、倾尽一生努力，为对方“偷偷越过边界”。边界可以是国境，也可以是生死、身份或命运设下的界线；琼·贝兹平静的唱腔让这份越界显得温柔而决绝。编曲简洁克制，让这份承诺显得格外真诚动人。",
    "key_line_original": "Steal across the border",
    "key_line_zh": "悄悄越过边界",
    "listening_note_zh": "Ron Davies之妹Gail Davies曾形容此曲带古典气质；其致敬专辑中以缓慢的墨西哥华尔兹呈现。",
    "sources": [
      "https://en.wikipedia.org/wiki/Play_Me_Backwards",
      "https://www.onamrecords.com/sites/default/files/2022-02/Gail_Davies_Nashville_Scene_2013_3_28.pdf",
      "https://www.lyricsondemand.com/j/joanbaezlyrics/stealacrosstheborderlyrics.html"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·月光祈祷",
        "meaning_zh": "姑娘在岸边祈祷，歌者提醒她：得到所求未必是幸事。"
      },
      {
        "label_zh": "副歌一·放下骄傲",
        "meaning_zh": "旧路已消失，她愿放下骄傲，为对方越过边界。"
      },
      {
        "label_zh": "第二节·为往事付代价",
        "meaning_zh": "人在尘影中梦见蓝天，却为自己未做过的事承受代价。"
      },
      {
        "label_zh": "结尾·一生承诺",
        "meaning_zh": "世界已经改变，她仍愿用一生努力，陪对方跨过去。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Lyrics On Demand，Joan Baez 版）",
      "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/stealacrosstheborderlyrics.html",
      "provider": "Lyrics On Demand",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": "已打开核对标题、艺人与歌词；该站为非官方转录，未找到更优先的官方/Shazam/Apple单曲/Musixmatch/Genius页，个别词句可能有转录误差。"
    }
  },
  "play-me-backwards::I'm with You": {
    "album": "Play Me Backwards",
    "album_year": 1992,
    "title": "I'm with You",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "母亲放手让儿子远行，并承诺永远相随",
    "interpretation_zh": "琼·贝兹在专辑内页写明，这首歌是唱给儿子Gabe的。母亲知道该放手了：看着他扬帆远去，虽然不舍，仍鼓励他迎风而行、追逐梦想，无论胜负都走正直的路。她回顾自己曾在清晨陪伴他，也承诺在最黑暗的夜里、在他跌倒或被逼到墙角时依然在场。爱在这里不是占有，而是退后一步的守望。反复的“我与你同在”简单直接，像母亲在孩子出门前一遍遍叮嘱，也像祝福。旋律温暖上扬，是全碟最明亮、最抚慰人心的一刻。",
    "key_line_original": "I'm with you",
    "key_line_zh": "我与你同在",
    "listening_note_zh": "专辑内页注明唱给儿子Gabe；部分歌词页另署Wally Wilson、Kenny Greenberg与Pat Bunch为合写者。",
    "sources": [
      "https://en.wikipedia.org/wiki/Play_Me_Backwards",
      "https://www.discogs.com/release/7477431-Joan-Baez-Play-Me-Backwards",
      "https://www.lyricsondemand.com/j/joanbaezlyrics/imwithyoulyrics.html"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·放手",
        "meaning_zh": "是时候让他自由远航，她虽不舍，仍说自己与他同在。"
      },
      {
        "label_zh": "第二节·迎风出发",
        "meaning_zh": "她鼓励他迎着风开始梦想，无论胜负都走高尚的路。"
      },
      {
        "label_zh": "桥段·晨光与暗夜",
        "meaning_zh": "她曾在晨光中陪伴，也会在他最黑暗的时刻守候。"
      },
      {
        "label_zh": "结尾·跌倒时",
        "meaning_zh": "当他跌倒、被逼到墙角、众人散去，她仍在身边。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Lyrics On Demand，Joan Baez 版）",
      "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/imwithyoulyrics.html",
      "provider": "Lyrics On Demand",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": "已打开核对标题、艺人与歌词；该站为非官方转录，未找到更优先的官方/Shazam/Apple单曲/Musixmatch/Genius页，个别词句可能有转录误差。"
    }
  },
  "play-me-backwards::I'm with You (Reprise)": {
    "album": "Play Me Backwards",
    "album_year": 1992,
    "title": "I'm with You (Reprise)",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "前曲的短暂重现，像祝福的回声",
    "interpretation_zh": "这是上一首《I'm with You》的重现版，时长不足一分钟，内容与情感都承接前曲：母亲放手让儿子远行，并承诺无论他走到哪里、经历胜负或跌倒，自己始终与他同在。它不展开新的故事，而像祝福说完后在房间里留下的回声，也为专辑前半段收束。把两首连着听，能感到那句承诺被再次确认——不是挽留，而是目送。歌词与前曲相同，故外链沿用前曲页面。短暂的重现也让听众在进入后半张专辑前稍作停留。",
    "key_line_original": "I'm with you",
    "key_line_zh": "我与你同在",
    "listening_note_zh": "重现版（Reprise），与前曲同词同情；建议与前曲连听。",
    "sources": [
      "https://en.wikipedia.org/wiki/Play_Me_Backwards",
      "https://www.lyricsondemand.com/j/joanbaezlyrics/imwithyoulyrics.html"
    ],
    "verse_sections": [
      {
        "label_zh": "重现·放手与承诺",
        "meaning_zh": "重唱放手远航与“我与你同在”的核心句，像母亲祝福的回声。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（同前曲 I'm with You）",
      "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/imwithyoulyrics.html",
      "provider": "Lyrics On Demand",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": "已打开核对标题、艺人与歌词；该站为非官方转录，未找到更优先的官方/Shazam/Apple单曲/Musixmatch/Genius页，个别词句可能有转录误差。"
    }
  },
  "play-me-backwards::Strange Rivers": {
    "album": "Play Me Backwards",
    "album_year": 1992,
    "title": "Strange Rivers",
    "category": "C",
    "songwriters": [
      "John Stewart"
    ],
    "language": "en",
    "theme_zh": "看不见的河流牵引命运与相遇",
    "interpretation_zh": "John Stewart把人生写成看不见的河流：镜中有声音、门边有面孔，通向从未见过的河；麻雀看似自由高飞，却也被水流牵引。人本可成为建造者，把梦想筑成阳光下的钢结构教堂，却因买了枪而被迫逃亡；人也常在某个街角忽然转弯，多年后仍想若走另一条路会怎样。琼·贝兹唱出其中的神秘与宿命感。副歌说这些河知道我们的命运，并把爱带到彼此面前——相遇既偶然，又仿佛早被水流安排。",
    "key_line_original": "Strange rivers",
    "key_line_zh": "奇异的河流",
    "listening_note_zh": "John Stewart原唱收于1987年《Punch the Big Guy》；Rosanne Cash曾引副歌纪念他。",
    "sources": [
      "https://en.wikipedia.org/wiki/Play_Me_Backwards",
      "https://en.wikipedia.org/wiki/Punch_the_Big_Guy",
      "https://www.lyricsondemand.com/j/joanbaezlyrics/strangeriverslyrics.html"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·镜与门",
        "meaning_zh": "镜中声音、门边面孔，通向未曾见过的河流；麻雀也受牵引。"
      },
      {
        "label_zh": "副歌·命运之河",
        "meaning_zh": "看不见的河知道人的命运，也把爱带到歌者面前。"
      },
      {
        "label_zh": "第二节·建造者与枪",
        "meaning_zh": "他本可筑起梦想，却因枪支走上逃亡之路。"
      },
      {
        "label_zh": "第三节·街角转弯",
        "meaning_zh": "人偶然转弯，多年后仍猜想另一条路的人生。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Lyrics On Demand，Joan Baez 版）",
      "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/strangeriverslyrics.html",
      "provider": "Lyrics On Demand",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": "已打开核对标题、艺人与歌词；该站为非官方转录，未找到更优先的官方/Shazam/Apple单曲/Musixmatch/Genius页，个别词句可能有转录误差。"
    }
  },
  "play-me-backwards::Through Your Hands": {
    "album": "Play Me Backwards",
    "album_year": 1992,
    "title": "Through Your Hands",
    "category": "C",
    "songwriters": [
      "John Hiatt"
    ],
    "language": "en",
    "theme_zh": "改变世界不靠声音，而靠双手去做",
    "interpretation_zh": "John Hiatt写了一个在公园长椅上做梦的人：钟琴声把他的心抛向远方，穿过黑暗与萤火，来到天使怀中。他追问自己还缺什么，天使回答，声音无法命令世界，移山的力量终将经由他的双手实现。琼·贝兹在内页说这首歌也唱给儿子Gabe，于是它既是人生箴言，也是母亲的期许：别空想未来、沉溺过去，简单的伸手相助就能搭起长久的桥；无论双手找到什么事，都要全心去做。编曲层层推进，副歌如圣歌般开阔而有力量。",
    "key_line_original": "Through your hands",
    "key_line_zh": "经由你的双手",
    "listening_note_zh": "John Hiatt原唱收于1990年《Stolen Moments》；外链为其Shazam歌词页。",
    "sources": [
      "https://en.wikipedia.org/wiki/Play_Me_Backwards",
      "https://www.shazam.com/song/1443458060/through-your-hands"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·长椅上的梦",
        "meaning_zh": "他在长椅上梦见宽阔公路，钟琴声把心带到天使身边。"
      },
      {
        "label_zh": "副歌·天使的回答",
        "meaning_zh": "声音不能命令世界，移山之力将经由双手实现。"
      },
      {
        "label_zh": "第二节·别只盘算",
        "meaning_zh": "人总为未来谋划、为过去做梦，却忘了伸手就能搭桥。"
      },
      {
        "label_zh": "第三节·全心去做",
        "meaning_zh": "双手找到的事要全心完成，疗愈就在那条公路上。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Shazam，John Hiatt 版）",
      "url": "https://www.shazam.com/song/1443458060/through-your-hands",
      "provider": "Shazam",
      "version": "词作者 John Hiatt 版",
      "language": "en",
      "notes": "已打开核对标题、艺人与完整歌词；非 Joan Baez 版。"
    }
  },
  "play-me-backwards::The Dream Song": {
    "album": "Play Me Backwards",
    "album_year": 1992,
    "title": "The Dream Song",
    "category": "C",
    "songwriters": [
      "Joan Baez",
      "Wally Wilson",
      "Kenny Greenberg"
    ],
    "language": "en",
    "theme_zh": "梦中之梦里，寻找自己的脸与声音",
    "interpretation_zh": "这首歌像一连串梦境蒙太奇：歌者跟随赤脚女孩走在环绕世界的溪边，无声交谈；小生灵谈论上帝，叶子变成眼泪，她跪在镜子屋里找不到自己的脸。母亲的发带化作高速公路，蓝吉他没有弦却能触动星辰，千鸟齐飞、天使欢唱，她终于认出自己的脸与安慰她的声音。醒来时她却冻在半途，不知自己是谁——原来是梦中之梦。弦乐四重奏衬托出它的飘忽，追问的仍是身份与信仰。它不提供答案，只把梦的逻辑原样呈现给听众。",
    "key_line_original": "A dream inside a dream",
    "key_line_zh": "梦中之梦",
    "listening_note_zh": "部分资料署名为Joan Baez与Ron Davies合写，与专辑曲目表的三人署名不一致，待核。",
    "sources": [
      "https://en.wikipedia.org/wiki/Play_Me_Backwards",
      "https://elusivedisc.com/joan-baez-play-me-backwards-180g-2lp/",
      "https://www.lyricsondemand.com/j/joanbaezlyrics/thedreamsonglyrics.html"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节·赤脚女孩",
        "meaning_zh": "她跟随女孩走在溪边，无声交谈，奇景不断浮现。"
      },
      {
        "label_zh": "第二节·镜子屋",
        "meaning_zh": "叶子成泪，她在镜屋中找不到脸，只听见安慰声。"
      },
      {
        "label_zh": "第三节·母亲与蓝吉他",
        "meaning_zh": "母亲发带化作公路，无弦蓝吉他的音乐触动星辰。"
      },
      {
        "label_zh": "结尾·梦中之梦",
        "meaning_zh": "千鸟齐飞后她认出自己，醒来却发现仍在梦里。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Lyrics On Demand，Joan Baez 版）",
      "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/thedreamsonglyrics.html",
      "provider": "Lyrics On Demand",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": "已打开核对标题、艺人与歌词；该站为非官方转录，未找到更优先的官方/Shazam/Apple单曲/Musixmatch/Genius页，个别词句可能有转录误差。"
    }
  },
  "play-me-backwards::The Edge of Glory": {
    "album": "Play Me Backwards",
    "album_year": 1992,
    "title": "The Edge of Glory",
    "category": "C",
    "songwriters": [
      "Joan Baez",
      "Wally Wilson",
      "Kenny Greenberg"
    ],
    "language": "en",
    "theme_zh": "写给父亲的歌：在荣耀边缘的家等他回来",
    "interpretation_zh": "琼·贝兹在内页写明，这首歌是怀着爱为父亲而写的。她的房子立在“荣耀的边缘”，四季更替仍安稳，恩典之梦一次次唤她回家。她曾毫无防护地走进狂风暴雨，寻找真理而非完美，途中又看见父亲的脸。她呼唤父亲听见那些未说出口的话，伸手想跨越多年隔阂，请他走出呼啸的风、进入心中的空地。清晨父亲的面容消失，屋里却多了一道明亮倒影——和解不必说尽，爱已留下光。以此收尾，整张专辑的回望最终落回家的安稳。",
    "key_line_original": "Edge of glory",
    "key_line_zh": "荣耀的边缘",
    "listening_note_zh": "专辑内页注明为父亲而写；部分歌词页另署Karen O'Connor参与创作。标题与Lady Gaga同名歌无关。",
    "sources": [
      "https://en.wikipedia.org/wiki/Play_Me_Backwards",
      "https://www.discogs.com/release/7477431-Joan-Baez-Play-Me-Backwards",
      "https://www.lyricsondemand.com/j/joanbaezlyrics/edgeofglorylyrics.html"
    ],
    "verse_sections": [
      {
        "label_zh": "副歌·荣耀边缘的家",
        "meaning_zh": "她的家安稳立于荣耀边缘，恩典之梦唤她归来。"
      },
      {
        "label_zh": "第一节·雨中寻真",
        "meaning_zh": "她无防护地穿过暴雨，寻求真理，又看见父亲的脸。"
      },
      {
        "label_zh": "第二节·呼唤父亲",
        "meaning_zh": "她请父亲听见未说出口的话，伸手跨越多年隔阂。"
      },
      {
        "label_zh": "结尾·晨光倒影",
        "meaning_zh": "清晨父亲面容消散，屋中却留下明亮的新倒影。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Lyrics On Demand，Joan Baez 版）",
      "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/edgeofglorylyrics.html",
      "provider": "Lyrics On Demand",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": "已打开核对标题、艺人与歌词；该站为非官方转录，未找到更优先的官方/Shazam/Apple单曲/Musixmatch/Genius页，个别词句可能有转录误差。"
    }
  },
  "gone-from-danger::No Mermaid": {
      "album": "Gone from Danger",
      "album_year": 1997,
      "title": "No Mermaid",
      "category": "C",
      "songwriters": [
          "Sinéad Lohan"
      ],
      "language": "en",
      "theme_zh": "爱情中的自由与边界",
      "interpretation_zh": "爱尔兰歌手Sinéad Lohan的作品。歌中人总想纵身去体验，伴侣却处处担心危险、想把她留在视线与掌控之内。她反复声明自己不是美人鱼，也不是渔夫的奴隶：她爱水、爱冒险，却不会为爱情变成被捕获、被豢养的生物。琼·贝兹以成熟女性的从容唱这首年轻人的歌，少了叛逆的尖锐，多了看透关系权力拉扯后的坚定——亲密不等于占有，自由也不是逃离，而是始终把头露出水面。这也是全专辑的开场宣言。",
      "key_line_original": "I keep my head above the waves",
      "key_line_zh": "我始终让头露出水面",
      "listening_note_zh": "副歌的重复像一次次浮出水面呼吸；听琼如何把倔强唱得轻盈而不咄咄逼人。",
      "sources": [
          "https://en.wikipedia.org/wiki/Gone_from_Danger",
          "https://www.lyricsondemand.com/j/joanbaezlyrics/nomermaidlyrics.html"
      ],
      "verse_sections": [
          {
              "label_zh": "第一段·海边",
              "meaning_zh": "两人来到水边，一人怕鲨鱼与危险，一人只想下水游泳；她游得时隐时现，对方又警告红旗危险，坦言不在她身边便孤单。"
          },
          {
              "label_zh": "副歌·声明",
              "meaning_zh": "她回答：我不是美人鱼，也不是渔夫的奴隶，我会自己把头露出水面——拒绝被爱情捕获与驯服。"
          },
          {
              "label_zh": "第二段·天花板与沙漠",
              "meaning_zh": "场景换成吊灯下与沙漠中：她愿为感受而活、宁可被晒成愉悦的颜色，也不愿像对方那样在压制下旁观人生。"
          },
          {
              "label_zh": "尾段·回到海边",
              "meaning_zh": "开场画面重现，争执没有解决，但她的立场更清楚：可以相爱，却不能以恐惧为名束缚她。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "Lyrics On Demand：No Mermaid（Joan Baez版，非官方转录）",
          "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/nomermaidlyrics.html",
          "provider": "Lyrics On Demand",
          "version": "Joan Baez",
          "language": "en",
          "notes": "未找到官方/Shazam/Musixmatch/Genius等更可靠的完整歌词页；此为非官方转录，可能有个别听写误差，请以唱片内页为准。已打开核实歌名与演唱者。"
      }
  },
  "gone-from-danger::Reunion Hill": {
      "album": "Gone from Danger",
      "album_year": 1997,
      "title": "Reunion Hill",
      "category": "C",
      "songwriters": [
          "Richard Shindell"
      ],
      "language": "en",
      "theme_zh": "内战遗孀的哀悼与守望",
      "interpretation_zh": "Richard Shindell专为琼·贝兹而写，以美国内战遗孀的第一人称叙述。丈夫离去十年，田野里仍能捡到士兵遗落的眼镜、钱币与金戒指；她当年给过溃兵面包、白兰地和时间，也曾擦拭许多士兵的额头，只盼其中一张脸是丈夫。最后她把思念托付给山丘上空盘旋的鹰，愿它飞得更高，替她继续看着那份爱。琼的演唱克制而深沉，让历史的伤痛落在一个女人的日常里。这是Shindell为她量身而写的代表作。",
      "key_line_original": "He might just keep our love in view",
      "key_line_zh": "也许它能替我继续守望我们的爱",
      "listening_note_zh": "注意结尾鹰的意象：哀悼没有变成绝望，而是把目光交给了天空。",
      "sources": [
          "https://en.wikipedia.org/wiki/Gone_from_Danger",
          "https://www.shazam.com/song/1565032045/reunion-hill"
      ],
      "verse_sections": [
          {
              "label_zh": "第一段·九月登山",
              "meaning_zh": "她在九月末登上团聚山，在巨石上睡去、做了一个不愿说出的梦；黄昏回家时仍低头寻找士兵遗物。"
          },
          {
              "label_zh": "第二段·十年之后",
              "meaning_zh": "衣衫褴褛的军队十年前曾穿过她的田地，她给他们食物、酒和时间，并为伤兵擦脸，暗暗寻找丈夫。"
          },
          {
              "label_zh": "桥段·告别",
              "meaning_zh": "她忘不了告别那天，自己跑上山丘，只为看丈夫穿过山谷、消失在树林里。"
          },
          {
              "label_zh": "尾段·鹰",
              "meaning_zh": "一只鹰每天在蓝天中盘旋，她祈愿它飞得更高，从高处替她守望那份未曾熄灭的爱。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "Shazam：Reunion Hill（Richard Shindell原唱版）",
          "url": "https://www.shazam.com/song/1565032045/reunion-hill",
          "provider": "Shazam",
          "version": "Richard Shindell（原唱/词曲作者版）",
          "language": "en",
          "notes": "未找到琼版Shazam页；此为词曲作者本人的版本，歌词与琼版一致。已打开核实歌名与演唱者。"
      }
  },
  "gone-from-danger::Crack in the Mirror": {
      "album": "Gone from Danger",
      "album_year": 1997,
      "title": "Crack in the Mirror",
      "category": "C",
      "songwriters": [
          "Betty Elders"
      ],
      "language": "en",
      "theme_zh": "儿童性虐待、沉默与否认",
      "interpretation_zh": "Betty Elders写儿童遭受性侵害的沉重作品，也是全专辑最令人不安的一首。镇边大房子里，雇工多年侵害小女孩，大人或不在场、或装作不知；多年后面对质问，对方仍说不记得、劝她埋葬过去，甚至暗示孩子会夸大其词。镜子上的裂缝象征家庭与自我的破碎，儿歌式的“全部倒下”更显残酷。琼清澈的嗓音不渲染悲情，反而让否认者的冷漠与受害者的孤独无所遁形。听时请留意内容可能令人不适。",
      "key_line_original": "There's a crack in the mirror",
      "key_line_zh": "镜子上有一道裂缝",
      "listening_note_zh": "这是全专辑最沉重的一首；听琼如何以平静的歌声控诉大人的沉默与否认。",
      "sources": [
          "https://en.wikipedia.org/wiki/Gone_from_Danger",
          "https://beta.critiquebrainz.org/review/53b2fe94-49b6-47a8-a177-4bfaa9a1fce3/revisions/1?l=en",
          "https://www.lyricsondemand.com/j/joanbaezlyrics/crackinthemirrorlyrics.html"
      ],
      "verse_sections": [
          {
              "label_zh": "开场·否认",
              "meaning_zh": "有人说记不起那个她永远忘不掉的男人，劝她放下过去，还说若道歉有用早就道歉了。"
          },
          {
              "label_zh": "副歌·裂镜",
              "meaning_zh": "镇边房子里有一面镜子，镜上有裂缝，一切随之倒塌——家庭的体面与孩子的世界一同破碎。"
          },
          {
              "label_zh": "童年段落",
              "meaning_zh": "她还是个小女孩，父亲常年在外，雇工留在家中；没人听见她哭，大人以无知掩盖罪责。"
          },
          {
              "label_zh": "十年侵害",
              "meaning_zh": "雇工被继续留用，十年间看着她长大并侵害她；歌中直言所有人手上都沾着血。"
          },
          {
              "label_zh": "尾段·再次否认",
              "meaning_zh": "对方仍说不记得、称孩子爱夸大；最后只剩她低语：没人能找到我了。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "Lyrics On Demand：Crack in the Mirror（Joan Baez版，非官方转录）",
          "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/crackinthemirrorlyrics.html",
          "provider": "Lyrics On Demand",
          "version": "Joan Baez",
          "language": "en",
          "notes": "未找到官方/Shazam/Musixmatch/Genius等更可靠的完整歌词页；此为非官方转录，可能有个别听写误差，请以唱片内页为准。已打开核实歌名与演唱者。"
      }
  },
  "gone-from-danger::February": {
      "album": "Gone from Danger",
      "album_year": 1997,
      "title": "February",
      "category": "C",
      "songwriters": [
          "Dar Williams"
      ],
      "language": "en",
      "theme_zh": "严冬中冻结的爱情",
      "interpretation_zh": "Dar Williams把一段关系的寒冬写得具体入骨：钥匙被扔进水里、冻在冰层中间，愤怒过后只剩沉默；两人先忘记球茎种在哪里，再忘记种过花，最后连花是什么都忘了。圣诞只剩红色眩光与无卡片的礼物，日子在铲雪与疲惫中循环。直到二月长得拖进三月，他指着番红花说“我仍爱你”，她却已记不起花为何物。结尾她与新恋人备柴过冬——不是不爱了，而是输给了那个二月。这也是Williams自己最钟爱的作品之一。",
      "key_line_original": "Can we live through February?",
      "key_line_zh": "我们能熬过这个二月吗？",
      "listening_note_zh": "番红花一段是全歌的心脏：他还记得爱，她却已忘记花是什么。",
      "sources": [
          "https://en.wikipedia.org/wiki/Gone_from_Danger",
          "https://jamesbellcentral.net/2018/10/30/eulogize-this-the-honesty-room-mortal-city-by-dar-williams/",
          "https://www.lyricsondemand.com/j/joanbaezlyrics/februarylyrics.html"
      ],
      "verse_sections": [
          {
              "label_zh": "第一段·冻住的钥匙",
              "meaning_zh": "她把他的钥匙扔进水里，钥匙冻在冰层半途；愤怒之后一切沉默，日常变得孤单，二月就此到来。"
          },
          {
              "label_zh": "第二段·遗忘",
              "meaning_zh": "他们先忘记球茎种处，再忘记种过，最后忘记植物是什么；她责怪他让自己冻结与遗忘，夜晚又长又冷。"
          },
          {
              "label_zh": "第三段·圣诞与雪",
              "meaning_zh": "圣诞像警告的红光，礼物没有卡片；雪不停下，他们总在铲雪，累极睡去，醒来仍在下雪。"
          },
          {
              "label_zh": "第四段·番红花",
              "meaning_zh": "二月拖进三月，他指着番红花说是花，她却问花是什么；他说：我仍爱你。"
          },
          {
              "label_zh": "尾段·新生活",
              "meaning_zh": "秋天她与新恋人配了新钥匙、一起劈柴备冬，承认自己已经输给了二月。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "Lyrics On Demand：February（Joan Baez版，非官方转录）",
          "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/februarylyrics.html",
          "provider": "Lyrics On Demand",
          "version": "Joan Baez",
          "language": "en",
          "notes": "未找到官方/Shazam/Musixmatch/Genius等更可靠的完整歌词页；此为非官方转录，可能有个别听写误差，请以唱片内页为准。已打开核实歌名与演唱者。"
      }
  },
  "gone-from-danger::Fishing": {
      "album": "Gone from Danger",
      "album_year": 1997,
      "title": "Fishing",
      "category": "C",
      "songwriters": [
          "Richard Shindell"
      ],
      "language": "en",
      "theme_zh": "移民审讯与人性尊严",
      "interpretation_zh": "Richard Shindell以移民官员的第一人称写审讯：他客气地请对方坐下，转眼便以遣返、录音机、钢笔和亲人的藏身处相威胁，逼无证渔民说出照片中同伴的名字，还以种族偏见和钓鱼消遣来套近乎。“钓鱼”既是官员口中的休闲，也是把人当鱼来钓的残忍比喻。结尾渔民终于开口，谈的却是故乡丰满的渔网与逃亡时留在珊瑚礁外的生活。琼唱出了官员的油滑与被审者的尊严，怒意压在平静之下。",
      "key_line_original": "You give them names and I won't deport you",
      "key_line_zh": "你说出他们的名字，我就不遣返你",
      "listening_note_zh": "全歌几乎是官员的独白，直到最后一节渔民才开口——那一刻的转换最动人。",
      "sources": [
          "https://en.wikipedia.org/wiki/Gone_from_Danger",
          "https://revkin.substack.com/p/a-1994-song-about-the-interrogation",
          "https://www.lyricsondemand.com/j/joanbaezlyrics/fishinglyrics.html"
      ],
      "verse_sections": [
          {
              "label_zh": "开场·交易",
              "meaning_zh": "官员迟到致歉，随即提出交易：说出照片里的人名，就不遣返他；录音机与钢笔都是威胁。"
          },
          {
              "label_zh": "威胁升级",
              "meaning_zh": "他暗示知道其亲人藏在哪里，逼问照片中挥手的人是谁，软硬兼施。"
          },
          {
              "label_zh": "套近乎",
              "meaning_zh": "得知对方是渔民后，他以偏见调侃，又聊起湖边钓鱼，试图拉近距离、诱其开口。"
          },
          {
              "label_zh": "逼问与钓鱼比喻",
              "meaning_zh": "他催促对方在“好公民”与“可怜农民”之间选择，讲起父亲教钓鱼，并把招供比作咬钩。"
          },
          {
              "label_zh": "尾段·渔民开口",
              "meaning_zh": "渔民终于说话：故乡渔网曾经丰满，逃亡时把网留在珊瑚礁外，它们还在深处等他。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "Lyrics On Demand：Fishing（Joan Baez版，非官方转录）",
          "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/fishinglyrics.html",
          "provider": "Lyrics On Demand",
          "version": "Joan Baez",
          "language": "en",
          "notes": "未找到官方/Shazam/Musixmatch/Genius等更可靠的完整歌词页；此为非官方转录，可能有个别听写误差，请以唱片内页为准。已打开核实歌名与演唱者。"
      }
  },
  "gone-from-danger::If I Wrote You": {
      "album": "Gone from Danger",
      "album_year": 1997,
      "title": "If I Wrote You",
      "category": "C",
      "songwriters": [
          "Dar Williams"
      ],
      "language": "en",
      "theme_zh": "书信、坦白与怕被看透",
      "interpretation_zh": "Dar Williams写一封不敢寄出的信。对方意外地写了信来，她便回信谈雪中的树与一只叫不出名字的鸟；可她心里清楚，若真把自己写透，对方认识了真实的她，便不会再回信。春水、梦想、被冰压弯的谷仓屋顶，都是两人之间说不清的隐喻。最后她坦言离开并非原计划，只是觉得世界需要爱与稳定的手；如今她安定、幸福，也爱着对方——而对方终将不再回信。琼把这份欲言又止唱得温柔而清醒。",
      "key_line_original": "And you would not write me again",
      "key_line_zh": "而你便不会再给我回信",
      "listening_note_zh": "副歌的假设句反复出现；听最后一节语气如何从害怕变成坦然的告别。",
      "sources": [
          "https://en.wikipedia.org/wiki/Gone_from_Danger",
          "http://www.soundhound.com/?t=100889397884719073"
      ],
      "verse_sections": [
          {
              "label_zh": "第一段·回信",
              "meaning_zh": "她没想到对方会写信，看着他的字句，她开始回信，写雪中的树和一只认不出的鸟。"
          },
          {
              "label_zh": "副歌·害怕",
              "meaning_zh": "她想：若我真的写给你，你便会认识我，然后再也不会回信。"
          },
          {
              "label_zh": "第二段·隐喻",
              "meaning_zh": "春水漫过溪流、谷仓屋顶被冰压弯，都像对方说出梦想、认清真相时的模样。"
          },
          {
              "label_zh": "尾段·坦白",
              "meaning_zh": "她说离开并非原计划，她曾想给世界爱与稳定的手；如今她安定幸福、依然爱他，而他不会再回信。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "SoundHound：If I Wrote You（Dar Williams原唱版）",
          "url": "http://www.soundhound.com/?t=100889397884719073",
          "provider": "SoundHound",
          "version": "Dar Williams（原唱/词曲作者版）",
          "language": "en",
          "notes": "页面标注版权为BMG Rights Management、作者Dar Williams。未找到琼版Shazam页，此为作者本人版本。已打开核实歌名与演唱者。"
      }
  },
  "gone-from-danger::Lily": {
      "album": "Gone from Danger",
      "album_year": 1997,
      "title": "Lily",
      "category": "C",
      "songwriters": [
          "Joan Baez",
          "Sharon Vaughn",
          "Wally Wilson",
          "Kenny Greenberg"
      ],
      "language": "en",
      "theme_zh": "童年友谊与女性的人生轨迹",
      "interpretation_zh": "全专辑唯一有琼署名的作品，源自她写童年朋友的诗。Lily住在镇边农舍，长辫像锚链一样沉重，父亲严厉；她是琼二年级时最好的朋友，十六岁离家结婚，只为逃离。一生之后琼在布法罗找到她，她仍是那个甜美的Lily，送上一朵用丝绸与回忆做成的玫瑰。副歌问她为何剪掉头发，称她为田野的公主、月亮的女儿——既怀念少女时代的彼此，也惋惜命运对她的磨损。署名各版本不一，见外链说明。",
      "key_line_original": "Princess of the field and daughter of the moon",
      "key_line_zh": "田野的公主，月亮的女儿",
      "listening_note_zh": "这是琼写给童年朋友的歌；听副歌里既亲昵又惋惜的呼唤。",
      "sources": [
          "https://en.wikipedia.org/wiki/Gone_from_Danger",
          "https://sonichits.com/video/Joan_Baez/Lily",
          "https://www.lyricsondemand.com/j/joanbaezlyrics/lilylyrics.html"
      ],
      "verse_sections": [
          {
              "label_zh": "第一段·童年",
              "meaning_zh": "Lily住在镇边农舍，长黑辫沉重如锚链，父亲严厉；她是“我”二年级时最好的朋友。"
          },
          {
              "label_zh": "第二段·逃离",
              "meaning_zh": "她有四个哥哥，孩子们在单间校舍上学；十六岁她离家结婚，那是她第一次逃离的机会。"
          },
          {
              "label_zh": "副歌·呼唤",
              "meaning_zh": "“我”问Lily为何剪掉头发，怀念两人从前的样子，称她为田野的公主、月亮的女儿。"
          },
          {
              "label_zh": "尾段·重逢",
              "meaning_zh": "一生之后“我”在布法罗找到她的家，她的眼神仍是当年的Lily，并送上一朵丝绸玫瑰。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "SonicHits（LyricFind授权）：Lily（Joan Baez版）",
          "url": "https://sonichits.com/video/Joan_Baez/Lily",
          "provider": "SonicHits / LyricFind",
          "version": "Joan Baez",
          "language": "en",
          "notes": "页面标注歌词由LyricFind授权提供，作者为Joan C. Baez、Sharon Vaughn、Kenny Greenberg、Walter Henry Jr. Wilson；但Lyrics On Demand等转录署名为Sharon Rice（她亦是本专辑和声歌手），维基则只列Baez/Wilson/Greenberg三人，署名存在出入。已打开核实歌名与演唱者。"
      }
  },
  "gone-from-danger::Who Do You Think I Am": {
      "album": "Gone from Danger",
      "album_year": 1997,
      "title": "Who Do You Think I Am",
      "category": "C",
      "songwriters": [
          "Sinéad Lohan"
      ],
      "language": "en",
      "theme_zh": "身份、误解与远离危险",
      "interpretation_zh": "Sinéad Lohan的另一首作品，也是专辑标题的出处。她用一连串否定来定义自己：不在山顶、不在地下、不易被找到，也不在冬天的庇护所里；那些贩卖秘密的人，何必向她解释她早已明白的事。副歌反复追问：你以为我是谁？你说我是谁？她曾飞过教堂尖塔、数着心碎的人，却不沉溺悲伤、不扔苦涩的石头。最后她说自己在沉默中远离危险，朝着太阳扭转生长。琼唱来，像一位走过半生的人对世人标签的温和回绝。",
      "key_line_original": "I am in silence gone from danger",
      "key_line_zh": "我在沉默中远离了危险",
      "listening_note_zh": "专辑名即出自这一句；听副歌的追问如何从质问变成自在。",
      "sources": [
          "https://en.wikipedia.org/wiki/Gone_from_Danger",
          "https://www.lyricsondemand.com/j/joanbaezlyrics/whodoyouthinkiamlyrics.html"
      ],
      "verse_sections": [
          {
              "label_zh": "第一段·否定",
              "meaning_zh": "她说自己不在山顶、不在地下、不溢出边缘、不易被找到，也不在冬日庇护所里。"
          },
          {
              "label_zh": "副歌·追问",
              "meaning_zh": "她问对方：你以为我是谁？你说我是谁？拒绝被他人的定义框住。"
          },
          {
              "label_zh": "第二段·飞翔",
              "meaning_zh": "她曾飞过教堂尖塔，听着钟声，数着心碎的人、追随他们的眼泪，却不沉溺悲伤。"
          },
          {
              "label_zh": "尾段·远离危险",
              "meaning_zh": "她说结束从未真正结束，空无也从未真正消失；她在沉默中远离危险，裹着善意朝太阳生长。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "Lyrics On Demand：Who Do You Think I Am（Joan Baez版，非官方转录）",
          "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/whodoyouthinkiamlyrics.html",
          "provider": "Lyrics On Demand",
          "version": "Joan Baez",
          "language": "en",
          "notes": "未找到官方/Shazam/Musixmatch/Genius等更可靠的完整歌词页；此为非官方转录，可能有个别听写误差，请以唱片内页为准。已打开核实歌名与演唱者。"
      }
  },
  "gone-from-danger::Mercy Bound": {
      "album": "Gone from Danger",
      "album_year": 1997,
      "title": "Mercy Bound",
      "category": "C",
      "songwriters": [
          "Mark Addison"
      ],
      "language": "en",
      "theme_zh": "无家可归者与慈悲的归宿",
      "interpretation_zh": "Mark Addison移居洛杉矶后，目睹贫富咫尺之隔而写下此歌。梦中一个近乎尖叫的声音来自城市街道：他在门廊里发抖、在小巷里藏身，却相信自己终将被救赎、走向慈悲。第二个梦是西洛杉矶街头孤单的孕妇，无人可打电话、无家可归，叙述者认出那也是自己。醒来后他有人安慰，许多人却彻夜绝望。结尾的祈愿把个人梦境推向所有人：请不要停止做梦，总有一天我们都将走向慈悲。琼的演唱让这份祈愿显得格外真诚。",
      "key_line_original": "Someday we'll all be mercy bound",
      "key_line_zh": "总有一天，我们都将走向慈悲",
      "listening_note_zh": "“mercy bound”可理解为“注定得到慈悲/走向慈悲的归宿”；听结尾如何把祈愿扩大到所有人。",
      "sources": [
          "https://en.wikipedia.org/wiki/Gone_from_Danger",
          "https://markaddisonproducer.com/interview",
          "https://www.lyricsondemand.com/j/joanbaezlyrics/mercyboundlyrics.html"
      ],
      "verse_sections": [
          {
              "label_zh": "第一段·梦中之声",
              "meaning_zh": "深夜梦中传来近乎尖叫的声音，来自寒冷的城市街道；那声音说自己在门廊发抖、在小巷藏身。"
          },
          {
              "label_zh": "副歌·信念",
              "meaning_zh": "声音相信自己终将被救赎，总有一天会走向慈悲的归宿。"
          },
          {
              "label_zh": "第二段·孕妇",
              "meaning_zh": "又梦见西洛杉矶街头孤单的年轻孕妇，无人可求助、无家可归；叙述者意识到那也是自己。"
          },
          {
              "label_zh": "桥段·森林之子",
              "meaning_zh": "他梦见自己如孩童在森林中徘徊呼喊，却穿不透周围的沉默。"
          },
          {
              "label_zh": "尾段·祈愿",
              "meaning_zh": "醒来他有人安慰，别人却彻夜绝望；他祈愿大家不要停止做梦，总有一天人人走向慈悲。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "Lyrics On Demand：Mercy Bound（Joan Baez版，非官方转录）",
          "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/mercyboundlyrics.html",
          "provider": "Lyrics On Demand",
          "version": "Joan Baez",
          "language": "en",
          "notes": "未找到官方/Shazam/Musixmatch/Genius等更可靠的完整歌词页；此为非官方转录，可能有个别听写误差，请以唱片内页为准。已打开核实歌名与演唱者。"
      }
  },
  "gone-from-danger::Money for Floods": {
      "album": "Gone from Danger",
      "album_year": 1997,
      "title": "Money for Floods",
      "category": "C",
      "songwriters": [
          "Richard Shindell"
      ],
      "language": "en",
      "theme_zh": "洪水、救灾与被抛弃的母亲",
      "interpretation_zh": "Richard Shindell以河边母亲Eliza的口吻叙述。女儿Louise七月将满三岁——如果七月还会来；洪水久久不退，田野不肯被水交还。副歌反复唱：人人都知道河会涨，但他们总能找到钱，总能找到治洪水的钱。总统乘直升机来视察、拥抱哭泣的姐姐，承诺尽力而为；可Eliza十六岁时被男友抛弃、独自生女的往事提醒听众：灾难时有钱有人来，日常的贫困与抛弃却无人过问。琼的演唱平静得近乎克制，讽刺因此更锋利。",
      "key_line_original": "They always find money for floods",
      "key_line_zh": "他们总能找到治洪水的钱",
      "listening_note_zh": "副歌每重复一次，讽刺就深一层；注意最后一段往事如何点题。",
      "sources": [
          "https://en.wikipedia.org/wiki/Gone_from_Danger",
          "https://sonichits.com/video/Joan_Baez/Money_for_Floods"
      ],
      "verse_sections": [
          {
              "label_zh": "第一段·Eliza",
              "meaning_zh": "Eliza住在河边，女儿Louise七月满三岁——如果七月还会来；洪水久久不退。"
          },
          {
              "label_zh": "副歌·治洪水的钱",
              "meaning_zh": "人人都知道河会涨，但他们总能找到钱，总能找到治洪水的钱。"
          },
          {
              "label_zh": "第二段·视察",
              "meaning_zh": "总统乘绿色直升机与州长一同视察，拥抱崩溃的姐姐，承诺会尽力而为。"
          },
          {
              "label_zh": "尾段·往事",
              "meaning_zh": "Eliza十六岁时男友说爱她却抛弃了她，她肚子越大，他跑得越快；副歌再起，意味更深。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "SonicHits（LyricFind授权）：Money for Floods（Joan Baez版）",
          "url": "https://sonichits.com/video/Joan_Baez/Money_for_Floods",
          "provider": "SonicHits / LyricFind",
          "version": "Joan Baez",
          "language": "en",
          "notes": "页面标注歌词由LyricFind授权提供、版权BMG Rights Management、作者Shindell。已打开核实歌名与演唱者。"
      }
  },
  "dark-chords-on-a-big-guitar::Sleeper": {
      "album": "Dark Chords on a Big Guitar",
      "album_year": 2003,
      "title": "Sleeper",
      "category": "C",
      "songwriters": [
          "Greg Brown"
      ],
      "language": "en",
      "theme_zh": "梦中旧爱与未曾实现的生活",
      "interpretation_zh": "格雷格·布朗把旧爱写成一位总在梦里来去的“沉睡者”。叙述者一会儿记得她站在门口的样子，一会儿想象威斯康星小农场、孩子与溪流构成的安稳日子，可这些画面始终像春梦一样明亮而抓不住。琼·贝兹六十二岁唱来，不再是年轻人的痴缠，而像回望一生中几次擦肩而过的人生：爱过的人、没有走成的路，最后都沉进黎明前的冷风里。反复的邀请既温柔又无奈——她只能在梦里同行。整首歌没有激烈的控诉，只有春日、农场与溪流等明亮意象反衬失去，使开场既温柔又带着整张专辑的暗色。",
      "key_line_original": "Sleeper, come and go with me",
      "key_line_zh": "沉睡的人啊，来与我同去吧",
      "listening_note_zh": "开场曲明亮的原声吉他与忧伤歌词形成对照；留意每段末尾同一句邀请如何一次比一次更像告别。",
      "sources": [
          "http://en.wikipedia.org/wiki/Dark_Chords_on_a_Big_Guitar",
          "http://www.gregbrown.org/gbdream1.html",
          "http://www.gregbrown.org/gbnews.html"
      ],
      "verse_sections": [
          {
              "label_zh": "第一段·四月的梦",
              "meaning_zh": "春天里，旧爱如鳟鱼穿过水潭般滑进梦境，叙述者为自己的遐想而羞赧，只能请她在梦中同行。"
          },
          {
              "label_zh": "第二段·门口的画家",
              "meaning_zh": "她曾是画家，留下行李箱便离去；叙述者仍记得她醉意朦胧地站在门口的模样。"
          },
          {
              "label_zh": "第三段·农场幻象",
              "meaning_zh": "他想象小农场、餐桌与爱人的手，可她终究为城里的工作离开了他的盐与柴烟。"
          },
          {
              "label_zh": "第四段·孩子与溪流",
              "meaning_zh": "他许诺带她和孩子穿过三叶草走向溪边，在星空下彼此相爱，如茶中的糖一样自然。"
          },
          {
              "label_zh": "第五段·黎明冷风",
              "meaning_zh": "最后的狂欢结束，冷风带来黎明、停车计时器与无意义梦中的身影，随后回到开头的梦。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "Greg Brown 官方网站《Dream Café》歌词页（含 Sleeper）",
          "url": "http://www.gregbrown.org/gbdream1.html",
          "provider": "Greg Brown official site (gregbrown.org)",
          "version": "original songwriter version",
          "language": "en",
          "notes": "词曲作者本人网站的整张专辑歌词页，Sleeper 为第2首；已打开验证。"
      }
  },
  "dark-chords-on-a-big-guitar::In My Time of Need": {
      "album": "Dark Chords on a Big Guitar",
      "album_year": 2003,
      "title": "In My Time of Need",
      "category": "C",
      "songwriters": [
          "Ryan Adams"
      ],
      "language": "en",
      "theme_zh": "贫穷夫妻一生的相互扶持",
      "interpretation_zh": "瑞安·亚当斯借一位老农夫的口吻，写一对早婚夫妻如何在干旱、债务与衰老中彼此依靠。雨是全曲的隐喻：最需要时天偏不下雨，人只能向身边的人讨一句“小雨会来的”安慰。叙述者并非单向索取，他也承诺在自己时日无多时仍去安慰对方，让她的微笑把自己带走。贝兹的演唱收敛而慈悲，把年轻作者笔下的老夫妻唱成了对长久陪伴的祈祷。这种把爱情写成生计与衰老中互相搀扶的视角，正是贝兹晚年最擅长的诠释：不浪漫化苦难，却让人相信陪伴本身就是答案。",
      "key_line_original": "Will you comfort me in my time of need",
      "key_line_zh": "在我需要的时候，你会安慰我吗",
      "listening_note_zh": "注意副歌里“雨”的意象与贝兹克制的颤音；她不煽情，反而让这句请求更显沉重。",
      "sources": [
          "http://en.wikipedia.org/wiki/Dark_Chords_on_a_Big_Guitar",
          "https://sonichits.com/video/Ryan_Adams/01_In_My_Time_Of_Need"
      ],
      "verse_sections": [
          {
              "label_zh": "第一段·旱地祈求",
              "meaning_zh": "叙述者请求伴侣在困顿时安慰自己、抚平伤害；最需要雨时偏偏无雨，尘土落在饲料上。"
          },
          {
              "label_zh": "副歌·小雨会来",
              "meaning_zh": "他希望她能说一句小雨将至，哪怕天空给不了什么；他也承诺以她的微笑为慰藉，彼此扶持到底。"
          },
          {
              "label_zh": "第二段·操持生计",
              "meaning_zh": "风平浪静时他开车进城买种不出的东西，双手劳作到出血，只因要养活家人，炉子上还藏着一点积蓄。"
          },
          {
              "label_zh": "第三段·时代变迁",
              "meaning_zh": "过去邻里互助，如今人老骨头累，他自知时日将近，再次请求陪伴。"
          },
          {
              "label_zh": "尾声·早婚一生",
              "meaning_zh": "两人年轻时结婚、留在故乡，把一切给了孩子；他问她是否愿意留下，尽管留给彼此相爱的时间太少。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "Ryan Adams 原版歌词（SonicHits / LyricFind 授权）",
          "url": "https://sonichits.com/video/Ryan_Adams/01_In_My_Time_Of_Need",
          "provider": "SonicHits (LyricFind licensed)",
          "version": "original artist version",
          "language": "en",
          "notes": "原唱者版本歌词页，页面标注 LyricFind 授权；已打开验证标题与作者。"
      }
  },
  "dark-chords-on-a-big-guitar::Rosemary Moore": {
      "album": "Dark Chords on a Big Guitar",
      "album_year": 2003,
      "title": "Rosemary Moore",
      "category": "C",
      "songwriters": [
          "Caitlin Cary"
      ],
      "language": "en",
      "theme_zh": "丧偶之后，重新获得自由",
      "interpretation_zh": "凯特琳·凯莉以近乎刻薄的幽默劝一位刚丧偶的老妇人：别再哭了，你自由了。歌词表面轻佻——摘下助听器去喝一杯、穿上漂亮裙子去跳舞——底下却是对一段耗尽半生的婚姻的同情：她照顾、哭泣了那么多年，葬礼上的眼泪早已多余。贝兹用带蓝调味的嗓音唱出这种“不合时宜”的诚实，让听众分不清这是安慰还是揭伤疤，而这正是歌曲动人之处。她既不替亡者辩护，也不要求寡妇表演悲伤，而是把“活下去”说得理直气壮；笑声里藏着的体贴，比眼泪更难得。",
      "key_line_original": "I think you're free now, Rosemary Moore",
      "key_line_zh": "我想你现在自由了，罗丝玛丽·摩尔",
      "listening_note_zh": "听贝兹如何用慵懒的乡村酒廊腔调处理尖刻歌词；提琴间奏像酒吧里的一次喘息。",
      "sources": [
          "http://en.wikipedia.org/wiki/Dark_Chords_on_a_Big_Guitar",
          "https://sonichits.com/video/Joan_Baez/Rosemary_Moore"
      ],
      "verse_sections": [
          {
              "label_zh": "第一段·去喝一杯",
              "meaning_zh": "叙述者劝她摘下助听器去喝酒，不必听旁人议论；亡夫即便死得不快乐，至少不贫穷，而她依然美丽，何必再哭。"
          },
          {
              "label_zh": "第二段·葬礼之后",
              "meaning_zh": "她多年的照顾与眼泪已在葬礼上耗尽，不必再扮悲伤；穿上裙子去城里跳舞，没有他的拖累会跳得更好。"
          },
          {
              "label_zh": "第三段·日常小乐趣",
              "meaning_zh": "廉价香烟、咖啡、纸牌、庭院甩卖与破车，构成她余生简单而自在的生活图景。"
          },
          {
              "label_zh": "尾声·重申自由",
              "meaning_zh": "开头的劝酒再次响起，落点从“你孤单了”转为“你自由了”，语气由调侃转为祝福。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "Joan Baez 版歌词（SonicHits）",
          "url": "https://sonichits.com/video/Joan_Baez/Rosemary_Moore",
          "provider": "SonicHits",
          "version": "Joan Baez version",
          "language": "en",
          "notes": "琼·贝兹演唱版歌词页，标注词曲作者 Caitlin Cary；已打开验证。页面为用户贡献文本，个别词句请与录音对照。"
      }
  },
  "dark-chords-on-a-big-guitar::Caleb Meyer": {
      "album": "Dark Chords on a Big Guitar",
      "album_year": 2003,
      "title": "Caleb Meyer",
      "category": "C",
      "songwriters": [
          "Gillian Welch",
          "David Rawlings"
      ],
      "language": "en",
      "theme_zh": "山间民谣式的自卫杀人叙事",
      "interpretation_zh": "吉莉安·韦尔奇与大卫·罗林斯写了一首宛如古老阿巴拉契亚民谣的歌：丈夫外出之夜，独居酿酒的凯莱布·迈耶闯入内莉·凯恩家企图强暴，她在祈祷中摸到碎瓶颈，割断了他的喉咙。副歌里她警告亡魂不要在夜里呼唤她的名字——得救并不等于安宁。贝兹以低沉克制的演唱和持续的电吉他和弦，把两分半钟唱得如一场噩梦，延续了她自六十年代以来的谋杀民谣传统。叙事不渲染施暴细节，却让每一次副歌都像夜里反复惊醒，幸存者的创伤因此成为歌曲真正的主题。",
      "key_line_original": "But when I go to sleep at night",
      "key_line_zh": "但当我夜里入睡时",
      "listening_note_zh": "全曲仅两分半，叙事极快；留意副歌每次出现时，恐惧如何从威胁转为亡魂的纠缠。",
      "sources": [
          "http://en.wikipedia.org/wiki/Dark_Chords_on_a_Big_Guitar",
          "https://www.shazam.com/id-id/song/79764941/caleb-meyer"
      ],
      "verse_sections": [
          {
              "label_zh": "开场·独居者",
              "meaning_zh": "凯莱布独自住在松林间，自己酿酒打发时间；某个傍晚他来到叙述者屋后，一再呼唤她的名字。"
          },
          {
              "label_zh": "副歌·亡魂警告",
              "meaning_zh": "她警告凯莱布的亡魂将戴着 哗啦作响的锁链，但夜里不要再呼唤她的名字。"
          },
          {
              "label_zh": "中段·闯入",
              "meaning_zh": "他盘问她丈夫去向，得知丈夫去了鲍灵格林办事，便摔碎酒瓶、揪住她的头发施暴。"
          },
          {
              "label_zh": "高潮·祈祷与反击",
              "meaning_zh": "她被按倒在松针床上祈求天使降临，指尖摸到瓶颈，如刀刃般划过他的脖子，鲜血涌出。"
          },
          {
              "label_zh": "尾声·阴魂不散",
              "meaning_zh": "副歌重复两遍，幸存者的恐惧并未随施暴者之死结束。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "Gillian Welch 原版歌词（Shazam）",
          "url": "https://www.shazam.com/id-id/song/79764941/caleb-meyer",
          "provider": "Shazam",
          "version": "original artist version",
          "language": "en",
          "notes": "原唱者版本 Shazam 歌词页；已打开验证。链接为印尼语界面，歌词本身为英文。"
      }
  },
  "dark-chords-on-a-big-guitar::Motherland": {
      "album": "Dark Chords on a Big Guitar",
      "album_year": 2003,
      "title": "Motherland",
      "category": "C",
      "songwriters": [
          "Natalie Merchant"
      ],
      "language": "en",
      "theme_zh": "对故土既批判又依恋的摇篮曲",
      "interpretation_zh": "娜塔莉·默钱特的“母国”既是被混凝土蔓延与贪婪吞噬的荒原，又是她哀求着“摇我入睡、别离开”的怀抱。这种矛盾在2001年“9·11”之后被赋予新的重量：默钱特原专辑将此曲献给遇难者，她说自己写作时更愤世嫉俗，后来它却成了对天真与安全的绝望祈求。贝兹2003年唱它，正值伊拉克战争爆发之年，摇篮曲般的副歌因此既是安慰，也是对国家的质问。此曲后来亦见于现场专辑《Bowery Songs》。",
      "key_line_original": "Motherland, cradle me, close my eyes",
      "key_line_zh": "母国啊，摇着我，合上我的眼睛",
      "listening_note_zh": "留意贝兹在副歌的轻声哀求与主歌批判语气之间的落差；这是全专辑政治意味最含蓄也最深的一首。",
      "sources": [
          "http://en.wikipedia.org/wiki/Dark_Chords_on_a_Big_Guitar",
          "https://music.apple.com/us/album/motherland/182601854",
          "https://www.thelantern.com/2001/11/merchant-dedicates-motherland/"
      ],
      "verse_sections": [
          {
              "label_zh": "第一段·无处可逃",
              "meaning_zh": "叙述者问能逃到哪里去，远离熟悉的一切与以惊人速度蔓延的混凝土。"
          },
          {
              "label_zh": "第二段·回望荒原",
              "meaning_zh": "离开前最后看一眼、记在心里，不要留恋这片荒原；走时把心收好，不要轻易示人。"
          },
          {
              "label_zh": "副歌·摇篮曲祈求",
              "meaning_zh": "她请求母国像摇篮一样抱着她、哄她入睡、保证她安全、陪在身边不要走。"
          },
          {
              "label_zh": "第三段·贪婪之问",
              "meaning_zh": "她质问“五分钱商店女王”看见了什么——是否只有欲望、贪婪与无底的攫取。"
          },
          {
              "label_zh": "桥段与尾声·无名者的自由",
              "meaning_zh": "她愿为对方的幸福做任何事，又羡慕那位“无脸、无名、无辜、无罪而自由”的人，副歌在哀求中结束。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "Natalie Merchant 原版专辑页（Apple Music，含 Motherland）",
          "url": "https://music.apple.com/us/album/motherland/182601854",
          "provider": "Apple Music",
          "version": "original artist album page",
          "language": "en",
          "notes": "未找到可靠的单曲歌词页，此为原唱者同名专辑的 Apple Music 页面；在 Apple Music 中打开同名曲目可查看歌词。已打开验证专辑与艺人，网页版未直接显示完整歌词。"
      }
  },
  "dark-chords-on-a-big-guitar::Wings": {
      "album": "Dark Chords on a Big Guitar",
      "album_year": 2003,
      "title": "Wings",
      "category": "C",
      "songwriters": [
          "Josh Ritter"
      ],
      "language": "en",
      "theme_zh": "边境之旅与长出翅膀的梦",
      "interpretation_zh": "年轻的乔希·里特写了一场穿越爱达荷边境的奇幻旅程：传教士、保留地、圣徒与殉道者、偷来的骡子、开凿隧道的爆破声，宗教与拓荒史交织。叙述者与安妮一路寻找“家”，梦里长出翅膀，找到一个能听见自己歌唱的地方。结尾一群人消失在雾中，安妮说看见他们夹克下藏着翅膀——自由也许属于那些被迫迁徙的人。贝兹以民谣式的平静演唱，让这首歌成为专辑中最轻盈的梦境。地名与宗教意象的堆叠并不指向确切答案，反而像美国西部本身：辽阔、混杂，人人都在寻找可以落脚之处。",
      "key_line_original": "Last night I dreamt that I grew wings",
      "key_line_zh": "昨夜我梦见自己长出了翅膀",
      "listening_note_zh": "地名密集，不必逐一查考；把它们当作节奏与风景，留意副歌两次出现时“家”的含义变化。",
      "sources": [
          "http://en.wikipedia.org/wiki/Dark_Chords_on_a_Big_Guitar",
          "https://sonichits.com/video/Josh_Ritter/Wings"
      ],
      "verse_sections": [
          {
              "label_zh": "第一段·夜渡边境",
              "meaning_zh": "两人夜里跟着黑袍传教士越过边境，来到保留地边缘的卡塔尔多传教站，圣徒俯视着垂死的皈依者。"
          },
          {
              "label_zh": "第二段·骡背之旅",
              "meaning_zh": "叙述者偷了骡子载安妮骑向科达伦，途经小镇，隧道爆破声中谈起耶稣乘火车归来的想象。"
          },
          {
              "label_zh": "副歌·翅膀之梦",
              "meaning_zh": "他说这是他的家：昨夜梦见长出翅膀，找到一个能听见自己歌唱的地方。"
          },
          {
              "label_zh": "第三段·河流与市集",
              "meaning_zh": "他们乘木材船漂向汉福德，途经渔场与工厂镇；市集上银子、秋海棠、炸药与牲口混杂，他感叹镀金笼中的歌鸟显得平凡。"
          },
          {
              "label_zh": "尾声·雾中人群",
              "meaning_zh": "记者与商人涌来时，他们只看见低地与云；一群人冒雨奔向边境消失在雾中，安妮说他们夹克下有翅膀。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "Josh Ritter 原版歌词（SonicHits / LyricFind 授权）",
          "url": "https://sonichits.com/video/Josh_Ritter/Wings",
          "provider": "SonicHits (LyricFind licensed)",
          "version": "original artist version",
          "language": "en",
          "notes": "原唱者版本歌词页，页面标注 LyricFind 授权；已打开验证标题与作者。"
      }
  },
  "dark-chords-on-a-big-guitar::Rexroth's Daughter": {
      "album": "Dark Chords on a Big Guitar",
      "album_year": 2003,
      "title": "Rexroth's Daughter",
      "category": "C",
      "songwriters": [
          "Greg Brown"
      ],
      "language": "en",
      "theme_zh": "寻找一位永远擦肩而过的女子",
      "interpretation_zh": "专辑名正出自此曲。格雷格·布朗的叙述者在冬夜准备告别，云从内布拉斯加涌来，如“大吉他上的暗和弦”；他说自己在寻找“雷克斯罗斯的女儿、朋友的朋友”——一个从未真正得到、也永远找不完的人。她来过又消失，留下“生活是熟透的瓜，又甜又狼藉”之类的话。歌曲后半从私人思念扩展到邻里谋杀、媒体灌输与对孩子的祈祷，寻找因此成为对真诚与慈悲的寻找。贝兹的演唱让这首长歌如夜话般绵延，此曲亦见于《Bowery Songs》现场版。",
      "key_line_original": "Dark chords on a big guitar",
      "key_line_zh": "大吉他上的暗和弦",
      "listening_note_zh": "这是专辑的题眼；听贝兹如何处理长句的呼吸，以及每段末尾“我在寻找”如何层层推进。",
      "sources": [
          "http://en.wikipedia.org/wiki/Dark_Chords_on_a_Big_Guitar",
          "http://www.gregbrown.org/gblyricscovenant.html",
          "http://www.gregbrown.org/gbnews.html"
      ],
      "verse_sections": [
          {
              "label_zh": "开场·冬夜告别",
              "meaning_zh": "最冷的冬夜，叙述者准备告别，梦见孩子们认识星星的群山；云如暗和弦涌来，他说自己在寻找雷克斯罗斯的女儿。"
          },
          {
              "label_zh": "第二段·雷雨记忆",
              "meaning_zh": "他难忘密歇根的雷暴与她的亲近，也记得她转身离去时抱臂的姿态；他曾在西北见过她的踪影。"
          },
          {
              "label_zh": "第三段·来去无踪",
              "meaning_zh": "他想要的不过是路对面的田野与几个朋友；她总是来而复去，最长的爱也不会太长，她站在门口说生活又甜又狼藉。"
          },
          {
              "label_zh": "第四段·城市与街巷",
              "meaning_zh": "他想了解她，她却说害羞；问候转眼成告别，她回到公路与城市诗篇，他在本街继续寻找。"
          },
          {
              "label_zh": "尾声·慈悲与春天",
              "meaning_zh": "从隔壁谋杀犯到对孩子的祈祷，他领悟真实不过是慈悲；春天会回来，而他大概永远在寻找。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "Greg Brown 官方网站《Covenant》歌词页（含 Rexroth's Daughter）",
          "url": "http://www.gregbrown.org/gblyricscovenant.html",
          "provider": "Greg Brown official site (gregbrown.org)",
          "version": "original songwriter version",
          "language": "en",
          "notes": "词曲作者本人网站的整张专辑歌词页，Rexroth's Daughter 为第2首；已打开验证。"
      }
  },
  "dark-chords-on-a-big-guitar::Elvis Presley Blues": {
      "album": "Dark Chords on a Big Guitar",
      "album_year": 2003,
      "title": "Elvis Presley Blues",
      "category": "C",
      "songwriters": [
          "Gillian Welch",
          "David Rawlings"
      ],
      "language": "en",
      "theme_zh": "猫王之死与约翰·亨利的对照",
      "interpretation_zh": "韦尔奇与罗林斯在猫王去世之夜的回望中，写一个梳好头发、穿着母亲缝的衬衫上电台的乡下男孩，如何以身体的扭动打破黑白界限、仿佛把灵魂押在舞台上。后半曲笔锋一转：晚年的埃尔维斯孤独衰败，竟羡慕民谣英雄约翰·亨利倒下死去的干脆——亨利赢了蒸汽钻，埃尔维斯却输给了漫长的下坡路。贝兹以蓝调的摇摆唱出这首悼歌，既致敬摇滚之王，也哀悼所有被名声耗尽的人。歌曲不猎奇地消费他的陨落，而是把巨星还原为普通人，这份克制与贝兹的嗓音相得益彰。",
      "key_line_original": "Just a country boy that combed his hair",
      "key_line_zh": "不过是个梳好头发的乡下男孩",
      "listening_note_zh": "留意每段重复的“我想起埃尔维斯去世那天”如丧钟；贝兹的蓝调处理比原版更显沧桑。",
      "sources": [
          "http://en.wikipedia.org/wiki/Dark_Chords_on_a_Big_Guitar",
          "https://sonichits.com/video/Gillian_Welch/Elvis_Presley_Blues"
      ],
      "verse_sections": [
          {
              "label_zh": "第一段·乡下男孩",
              "meaning_zh": "叙述者想起埃尔维斯去世那天：他原只是梳好头发、穿母亲缝的衬衫上电台的乡下男孩，扭动得前所未见。"
          },
          {
              "label_zh": "第二段·打破黑白",
              "meaning_zh": "他把一切带出黑白世界，紧握魔杖般的力量，扭动如飓风、如狂热的布道者，仿佛押上灵魂。"
          },
          {
              "label_zh": "第三段·漫长衰败",
              "meaning_zh": "晚年的他孤独地走下坡路，羡慕约翰·亨利倒下死去的幸福；亨利的锤声如银如金，赢了蒸汽钻。"
          },
          {
              "label_zh": "尾声·回到起点",
              "meaning_zh": "副歌式回望再次响起，乡下男孩的形象与死亡之夜重叠，悼念无从收束。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "Gillian Welch 原版歌词（SonicHits / LyricFind 授权）",
          "url": "https://sonichits.com/video/Gillian_Welch/Elvis_Presley_Blues",
          "provider": "SonicHits (LyricFind licensed)",
          "version": "original artist version",
          "language": "en",
          "notes": "原唱者版本歌词页，页面标注 LyricFind 授权与两位作者；已打开验证。"
      }
  },
  "dark-chords-on-a-big-guitar::King's Highway": {
      "album": "Dark Chords on a Big Guitar",
      "album_year": 2003,
      "title": "King's Highway",
      "category": "C",
      "songwriters": [
          "Joe Henry"
      ],
      "language": "en",
      "theme_zh": "杀人者第一人称的公路独白",
      "interpretation_zh": "乔·亨利以第一人称写一个在“国王公路”上随机杀人的男子：他可能改变主意，也可能不；受害者只是路过小镇、“看起来合适”、在他招手时停下，便被他亲手杀死，他甚至抱着对方倒下，并把抢走的一点财物说成事后才想起的细节。这种平静的任意性比血腥更令人发冷。贝兹不带评判地唱完，如同她早年唱谋杀民谣——不替人物辩护，也不替听众安心，让黑暗自己说话。公路在此不再象征自由，而成为任意暴力发生的场所；听众被迫直视人性中无法解释的冷漠。",
      "key_line_original": "I might just change my mind",
      "key_line_zh": "我也许会改变主意",
      "listening_note_zh": "听贝兹近乎耳语的叙述与电吉他的鸣响；恐怖感来自语气的平常，而非高声。",
      "sources": [
          "http://en.wikipedia.org/wiki/Dark_Chords_on_a_Big_Guitar",
          "https://www.lyricsondemand.com/j/joanbaezlyrics/kingshighwaylyrics.html"
      ],
      "verse_sections": [
          {
              "label_zh": "第一段·可能改变主意",
              "meaning_zh": "叙述者说自己也许会改变主意，故事如何展开无人能料；有人只是虚张声势，有人会在今夜的公路上迷失。"
          },
          {
              "label_zh": "第二段·麻木的夜",
              "meaning_zh": "他像许多人一样躺在床上麻木无感，醒来发现天色已如此之暗，只能等待一个陌生人出现在公路上。"
          },
          {
              "label_zh": "第三段·杀人经过",
              "meaning_zh": "事情并非按计划发生：他亲手杀了一个人，却抱着对方倒下；对方来不及害怕，脸上只有惊讶。"
          },
          {
              "label_zh": "尾声·任意的理由",
              "meaning_zh": "他拿走对方仅有的一点东西只是事后之举；杀人只因对方路过、看起来合适、停下了车。开头的话再次响起，循环未止。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "Joan Baez 版歌词（Lyrics On Demand，非官方转录）",
          "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/kingshighwaylyrics.html",
          "provider": "Lyrics On Demand",
          "version": "Joan Baez version (unofficial transcription)",
          "language": "en",
          "notes": "未找到官方或授权歌词页，此为非官方转录，标注作者 Joe Henry；已打开验证标题与艺人，个别词句请与录音对照。"
      }
  },
  "dark-chords-on-a-big-guitar::Christmas in Washington": {
      "album": "Dark Chords on a Big Guitar",
      "album_year": 2003,
      "title": "Christmas in Washington",
      "category": "C",
      "songwriters": [
          "Steve Earle"
      ],
      "language": "en",
      "theme_zh": "呼唤伍迪·格思里归来的政治哀歌",
      "interpretation_zh": "史蒂夫·厄尔写于1996年大选之夜：华盛顿的政客们为“再来四年、事情不再变坏”排练，叙述者独自在田纳西盯着屏幕，心里发慌，于是呼唤伍迪·格思里从天堂回头、复活归来，顺便请耶稣帮忙。他自陈曾追随格思里的足迹却迷了路，如今工会被击垮、红旗被撕碎，广播却说一切安好。贝兹以此曲收尾，并收入《Bowery Songs》现场版；厄尔后来更成为她下一张专辑的制作人。这既是抗议歌，也是对英雄缺席时代的招魂。",
      "key_line_original": "Come back Woody Guthrie to us now",
      "key_line_zh": "伍迪·格思里，现在回到我们身边吧",
      "listening_note_zh": "留意副歌从呼唤格思里扩展到艾玛·戈德曼、乔·希尔、马尔科姆·X与马丁·路德·金的名单式推进。",
      "sources": [
          "http://en.wikipedia.org/wiki/Dark_Chords_on_a_Big_Guitar",
          "https://sonichits.com/video/Steve_Earle/Christmas_in_Washington",
          "https://www.nonesuch.com/albums/christmas-washington"
      ],
      "verse_sections": [
          {
              "label_zh": "第一段·华盛顿圣诞",
              "meaning_zh": "圣诞时节，民主党为再执政四年排练，共和党喝着威士忌庆幸不会再有罗斯福式的连任；叙述者在田纳西家中盯着屏幕，心中不安。"
          },
          {
              "label_zh": "副歌·呼唤格思里",
              "meaning_zh": "他呼唤伍迪·格思里把目光从天堂移开、设法复活归来，若遇见耶稣请他帮忙。"
          },
          {
              "label_zh": "第二段·迷失的追随者",
              "meaning_zh": "他曾追随格思里的足迹，如今却在迷雾中踉跄；公路上有杀手，他为车轮出卖灵魂，被困在小镇。"
          },
          {
              "label_zh": "第三段·工会与广播",
              "meaning_zh": "狐狸进了鸡舍，工会被击垮、红旗被撕碎，广播却说一切安好；他与西斯科都知道这正走向地狱。"
          },
          {
              "label_zh": "尾声·英雄名单",
              "meaning_zh": "他呼唤艾玛·戈德曼、乔·希尔、马尔科姆·X与马丁·路德·金归来，在自由钟声中向塞尔玛进军，副歌收束。"
          }
      ],
      "full_translation": null,
      "lyrics_link": {
          "label": "Steve Earle 原版歌词（SonicHits）",
          "url": "https://sonichits.com/video/Steve_Earle/Christmas_in_Washington",
          "provider": "SonicHits",
          "version": "original artist version",
          "language": "en",
          "notes": "原唱者版本歌词页；已打开验证标题与艺人。"
      }
  },
  "day-after-tomorrow::God Is God": {
    "album": "Day After Tomorrow",
    "album_year": 2008,
    "title": "God Is God",
    "category": "C",
    "songwriters": [
      "Steve Earle"
    ],
    "language": "en",
    "theme_zh": "信仰、谦卑与不把自己当上帝",
    "interpretation_zh": "Steve Earle专为琼·贝兹而写、后来自己也录过的开场歌。歌中人相信预言与奇迹，相信灌木与树木里都有神圣之火，却一再提醒自己：上帝不是我，也不是我们。走遍世界、登上高山之后，他没有找到划分人群的界线，反而越来越不敢确信；连钱币上的话都在提醒他该信靠谁。信仰在这里不是占有真理的傲慢，而是承认有限、珍惜每一天重新做对的机会，并让自己微小的光去抵抗漫长的黑夜。",
    "key_line_original": "I believe in God, and God ain't me",
    "key_line_zh": "我信上帝，而上帝不是我",
    "listening_note_zh": "听副歌三次落点的变化：从“不是我”到“不是我们”，最后只剩“上帝就是上帝”，谦卑一层层扩大。",
    "sources": [
      "https://en.wikipedia.org/wiki/Day_After_Tomorrow_(Joan_Baez_album)",
      "https://www.allmusic.com/album/mw0000794535",
      "https://americansongwriter.com/7-songs-you-didnt-know-steve-earle-wrote-for-other-artists/",
      "https://www.lyricsondemand.com/j/joanbaezlyrics/godisgodlyrics.html"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·预言与奇迹",
        "meaning_zh": "有人能看见常人看不见的，并偶尔把秘密传给我们；神圣如火焰藏在草木之中，人人都能学唱天使的歌，但上帝并不等于歌者自己。"
      },
      {
        "label_zh": "第二段·走遍世界",
        "meaning_zh": "他登高望远，却没见过沙地上的界线或尘土里的钻石；命运展开时他愈发不确定，钱币也提醒他真正该信靠的不是自己或群体。"
      },
      {
        "label_zh": "桥段·名字",
        "meaning_zh": "以他有限的理解，上帝不在乎他用什么名字呼唤，他信与不信也不改变上帝；这把信仰从宗派争执中解放出来。"
      },
      {
        "label_zh": "尾段·微光",
        "meaning_zh": "他仍领受祝福：活着的每一天都是把事情做对的新机会，要让小小的光亮起、向黑夜抗争；至于自己为何在此，也许有答案，也许没有。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Lyrics On Demand：God Is God（Joan Baez版，非官方转录）",
      "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/godisgodlyrics.html",
      "provider": "Lyrics On Demand",
      "version": "Joan Baez",
      "language": "en",
      "notes": "未找到官方/Shazam/Apple/Musixmatch/Genius/SonicHits等更可靠的完整歌词页；此为非官方转录，可能有个别听写误差，请以唱片内页为准。已打开核实歌名与演唱者。此曲后见于Diamantes与75th Birthday现场版，内容可复用。"
    }
  },
  "day-after-tomorrow::Rose of Sharon": {
    "album": "Day After Tomorrow",
    "album_year": 2008,
    "title": "Rose of Sharon",
    "category": "C",
    "songwriters": [
      "Eliza Gilkyson"
    ],
    "language": "en",
    "theme_zh": "借《雅歌》意象写成熟的爱",
    "interpretation_zh": "Eliza Gilkyson借《圣经·雅歌》的花与果园意象写爱情，琼说若不知来历，会以为是古老的英国民歌。歌中女子自称沙仑的玫瑰、谷中的百合，在荆棘中被爱找到；爱人如森林中的苹果树，充满生命与欢愉。雨已停，她邀请爱人起身同去，因为他的爱是她最黑暗日子结出的果实。后半的亲密拥抱与“我是属我良人的”都来自雅歌传统，却被唱得温暖坦然，没有矫饰，只有历经风雨后仍愿意相爱的笃定。",
    "key_line_original": "Rise up my love and come away",
    "key_line_zh": "起来吧，我的爱人，与我同去",
    "listening_note_zh": "留意琼嗓音里的明亮感：这不是少女的初恋，而是走过漫长岁月后仍相信爱的歌。",
    "sources": [
      "https://en.wikipedia.org/wiki/Day_After_Tomorrow_(Joan_Baez_album)",
      "https://www.allmusic.com/album/mw0000794535",
      "https://www.doubleveeconcerts.nl/artists/joan-baez/",
      "https://www.lyricsondemand.com/j/joanbaezlyrics/roseofsharonlyrics.html"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·花与树",
        "meaning_zh": "她以沙仑玫瑰、谷中百合自喻，说自己在荆棘之间被爱找到；爱人如林中苹果树，形体美好、生命力旺盛。"
      },
      {
        "label_zh": "副歌·雨后同去",
        "meaning_zh": "她呼唤爱人起身同行，因为雨季已经过去；他的爱是她最黑暗的日子里结出的果实，她愿做他的玫瑰。"
      },
      {
        "label_zh": "第二段·拥抱",
        "meaning_zh": "爱人的手托着她的头、肩膀转向她，她不愿惊动这份拥抱；酒也不能安慰她，只有爱人可以。"
      },
      {
        "label_zh": "尾段·彼此属于",
        "meaning_zh": "她宣告自己属于爱人、爱人也属于她，渴望彼此亲近；副歌再起，雨后的邀请成为全歌的归宿。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Lyrics On Demand：Rose of Sharon（Joan Baez版，非官方转录）",
      "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/roseofsharonlyrics.html",
      "provider": "Lyrics On Demand",
      "version": "Joan Baez",
      "language": "en",
      "notes": "未找到官方/Shazam/Apple/Musixmatch/Genius/SonicHits等更可靠的完整歌词页；此为非官方转录，可能有个别听写误差，请以唱片内页为准。已打开核实歌名与演唱者。"
    }
  },
  "day-after-tomorrow::Scarlet Tide": {
    "album": "Day After Tomorrow",
    "album_year": 2008,
    "title": "Scarlet Tide",
    "category": "C",
    "songwriters": [
      "Elvis Costello",
      "T Bone Burnett"
    ],
    "language": "en",
    "theme_zh": "战争、丧偶与血色的潮汐",
    "interpretation_zh": "Elvis Costello与T Bone Burnett为2003年内战电影《冷山》而写，原由Alison Krauss演唱，并获奥斯卡与格莱美提名。歌以等待丈夫的女子口吻发问：是接受他的命运，还是离开此地？黑钟与小鸟的意象预示死亡，人因为想要一切而别无选择。副歌的“猩红潮汐”如血水顺山而下，把寡妇与新娘分开——战争制造的正是这种分离。后段把矛头指向如国王般的骗子与破坏一切的中间人，黎明将至，她却怕重逢只是再次失去。",
    "key_line_original": "We'll rise above the scarlet tide",
    "key_line_zh": "我们将越过那猩红的潮汐",
    "listening_note_zh": "全曲只有两分多钟，听琼如何把副歌唱得像祈祷：不是胜利，而是熬过血潮的愿望。",
    "sources": [
      "https://en.wikipedia.org/wiki/Day_After_Tomorrow_(Joan_Baez_album)",
      "https://en.wikipedia.org/wiki/The_Scarlet_Tide",
      "https://www.shazam.com/song/1440955593/the-scarlet-tide"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·离别的话",
        "meaning_zh": "她想起爱人临别之言，不知该接受他的命运还是远走他乡；黑钟声与鸟鸣像不祥的预兆，人因贪求一切而失去选择。"
      },
      {
        "label_zh": "副歌·猩红潮汐",
        "meaning_zh": "她愿众人能越过顺山流下的血色潮汐——那潮汐把寡妇与新娘分隔开，正是战争对家庭的撕裂。"
      },
      {
        "label_zh": "第二段·骗子与掮客",
        "meaning_zh": "人越过自己的决定，被卷入如国王般行事的骗子与破坏一切的中间人所操纵的机制，个体在其中无能为力。"
      },
      {
        "label_zh": "尾段·黎明",
        "meaning_zh": "夜色迅速退去、黎明将至，她反问为何要盼他回来、只为再次失去他；副歌两次重复，祈祷意味更浓。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Shazam：The Scarlet Tide（Alison Krauss原唱版）",
      "url": "https://www.shazam.com/song/1440955593/the-scarlet-tide",
      "provider": "Shazam",
      "version": "Alison Krauss（原唱版）",
      "language": "en",
      "notes": "琼版题名为Scarlet Tide；此为《冷山》原唱版，歌词与琼版一致。已打开核实歌名、演唱者与作者。"
    }
  },
  "day-after-tomorrow::Day After Tomorrow": {
    "album": "Day After Tomorrow",
    "album_year": 2008,
    "title": "Day After Tomorrow",
    "category": "C",
    "songwriters": [
      "Tom Waits",
      "Kathleen Brennan"
    ],
    "language": "en",
    "theme_zh": "士兵的家书与反战之问",
    "interpretation_zh": "Tom Waits与Kathleen Brennan的作品，出自Waits 2004年专辑，琼只用自己的吉他伴奏，唱得像一封从战场寄回伊利诺伊的家书。年轻士兵数着日子，怀念铲雪、耙叶这样的日常，梦想抱住家人；随后他识破关于“士兵意义”的谎言，追问敌我向同一位上帝祈祷时，上帝如何选择、拒绝谁的祈祷。他说自己不是为正义或自由而战，只是为活命、为再多活一天；幸运的人才能在“后天”回家。标题因此既是盼望，也是残酷的悬念。",
    "key_line_original": "Only the lucky ones come home",
    "key_line_zh": "只有幸运的人才能回家",
    "listening_note_zh": "听琼独唱独奏的克制：没有煽情，问题一句比一句重，最后落在二十一岁生日的平静里。",
    "sources": [
      "https://en.wikipedia.org/wiki/Day_After_Tomorrow_(Joan_Baez_album)",
      "https://www.allmusic.com/album/mw0000794535",
      "https://americansongwriter.com/tom-waits-doesnt-write-many-protest-songs-but-these-lyrics-qualify/",
      "https://www.shazam.com/song/1443521871/day-after-tomorrow"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·来信",
        "meaning_zh": "他收到家信，想念家人、数着日子，仍相信世界尽头有金子，盼着后天回到伊利诺伊的家。"
      },
      {
        "label_zh": "第二段·寒冷与日常",
        "meaning_zh": "异乡又苦又冷，他厌倦听命，怀念故乡小镇，更怀念铲雪耙叶的平凡生活，盼飞机后天降落。"
      },
      {
        "label_zh": "第三段·谎言",
        "meaning_zh": "他夜夜梦见拥抱家人，却意识到他们被灌输了关于士兵意义的谎言，不知该如何面对已流的血。"
      },
      {
        "label_zh": "第四段·向谁祈祷",
        "meaning_zh": "他指出对面的人同样不想死、也向同一位上帝祈祷，于是追问上帝如何抉择、谁转动命运之轮。"
      },
      {
        "label_zh": "尾段·为活命而战",
        "meaning_zh": "他坦言不是为正义或自由而战，只是为自己的命；士兵如路上的碎石，只有幸运者能回家，季节更替中他迎来二十一岁。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Shazam：Day After Tomorrow（Joan Baez版）",
      "url": "https://www.shazam.com/song/1443521871/day-after-tomorrow",
      "provider": "Shazam",
      "version": "Joan Baez",
      "language": "en",
      "notes": "已打开核实歌名与演唱者，为琼版完整歌词页。"
    }
  },
  "day-after-tomorrow::Henry Russell's Last Words": {
    "album": "Day After Tomorrow",
    "album_year": 2008,
    "title": "Henry Russell's Last Words",
    "category": "C",
    "songwriters": [
      "Diana Jones"
    ],
    "language": "en",
    "theme_zh": "矿难遗书与至死不渝的爱",
    "interpretation_zh": "Diana Jones根据真实事件写成：1927年西弗吉尼亚Everettville矿难中，苏格兰移民矿工Henry Russell被困井下，用煤块在水泥袋纸上给妻子Mary写下遗言，纸条后来在他饭盒里被发现。歌几乎逐句取自遗书，每句后都重复对Mary的爱。他说空气越来越差、已与上帝和好；下矿是为孩子与更好的日子；请妻子留在美国、给孩子一个家、可以再嫁不要孤单；他将被埋在穷人墓里，请转告父亲他的灵魂已得救，并约在天堂相见。琼的演唱让私人遗书成为对劳动者的纪念。",
    "key_line_original": "Oh how I love you Mary",
    "key_line_zh": "哦，我多么爱你，玛丽",
    "listening_note_zh": "每句遗言后重复的呼唤是全歌的心跳；听琼如何唱得平稳，让悲伤自己涌上来。",
    "sources": [
      "https://en.wikipedia.org/wiki/Day_After_Tomorrow_(Joan_Baez_album)",
      "https://news.lib.wvu.edu/2018/04/30/everettville-mine-disaster-in-their-own-words/",
      "https://theartsdesk.com/new-music/diana-jones-lexington-review-crossroads-folk-and-country",
      "https://www.lyricsondemand.com/j/joanbaezlyrics/henryrussellslastwordslyrics.html"
    ],
    "verse_sections": [
      {
        "label_zh": "开场·空气变差",
        "meaning_zh": "他说自己还活着，但空气越来越差；已经与上帝和好，每一句后都重复对Mary的爱。"
      },
      {
        "label_zh": "第二段·为何下矿",
        "meaning_zh": "Mary从未问他为何下矿，他回答：是为了孩子，也是为了更好的日子——劳动者的牺牲被一语道尽。"
      },
      {
        "label_zh": "第三段·嘱托",
        "meaning_zh": "他请妻子留在美国、给孩子们一个家，并劝她再嫁、不要孤单；此时他们渐渐虚弱、心跳加快，却想着家人而不觉痛苦。"
      },
      {
        "label_zh": "尾段·天堂之约",
        "meaning_zh": "他预知自己会被埋在穷人墓里，请转告父亲他的灵魂已得救，并说在天堂等她；最后只剩对Mary的呼唤。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Lyrics On Demand：Henry Russell's Last Words（Joan Baez版，非官方转录）",
      "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/henryrussellslastwordslyrics.html",
      "provider": "Lyrics On Demand",
      "version": "Joan Baez",
      "language": "en",
      "notes": "未找到官方/Shazam/Apple/Musixmatch/Genius/SonicHits等更可靠的完整歌词页；此为非官方转录，可能有个别听写误差，请以唱片内页为准。已打开核实歌名与演唱者。"
    }
  },
  "day-after-tomorrow::I Am a Wanderer": {
    "album": "Day After Tomorrow",
    "album_year": 2008,
    "title": "I Am a Wanderer",
    "category": "C",
    "songwriters": [
      "Steve Earle"
    ],
    "language": "en",
    "theme_zh": "流浪者、难民、劳工与囚徒",
    "interpretation_zh": "Steve Earle为琼而写，据说在一次录音前夜连夜完成，后来他自己也录了。歌用四个身份轮换第一人称：脚踏实地、心在袖口、头在云端的流浪者；被迫离开故土、再也见不到群山的难民；脖子上挂着牌子、只求尊严信任与尊重的劳工；以及在牢房里踱步、钥匙被吞掉的囚徒。四者其实是同一个人——被世界抛下的人。结尾回到流浪者，远方海岸上空的星星归他所有：他一无所有，却仍在漂泊中保有自由与记忆。",
    "key_line_original": "I am a wanderer, feet on the ground",
    "key_line_zh": "我是个流浪者，双脚踏着大地",
    "listening_note_zh": "四段身份如四张面孔，听琼用同一副嗓音把他们唱成同一个人。",
    "sources": [
      "https://en.wikipedia.org/wiki/Day_After_Tomorrow_(Joan_Baez_album)",
      "https://www.allmusic.com/album/mw0000794535",
      "https://www.doubleveeconcerts.nl/artists/joan-baez/",
      "https://www.lyricsondemand.com/j/joanbaezlyrics/iamawandererlyrics.html"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·流浪者",
        "meaning_zh": "他双脚踏地、心袒露在外、头在云端，宣称远方海岸上空的星星归他所有，要永远漂泊下去。"
      },
      {
        "label_zh": "第二段·难民",
        "meaning_zh": "他被从故土撕开、被抛向世界尽头，再也见不到引以为傲的群山，却始终记得它们。"
      },
      {
        "label_zh": "第三段·劳工",
        "meaning_zh": "他脖子上挂着牌子，只求以工作换取尊严、信任与尊重，站在街角提醒人们：他还没有得到这些。"
      },
      {
        "label_zh": "第四段·囚徒与归返",
        "meaning_zh": "他在牢房里三步一回头，钥匙被吞掉，却相信终有一天自由；结尾回到流浪者的自画像，漂泊成为尊严本身。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Lyrics On Demand：I Am a Wanderer（Joan Baez版，非官方转录）",
      "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/iamawandererlyrics.html",
      "provider": "Lyrics On Demand",
      "version": "Joan Baez",
      "language": "en",
      "notes": "未找到官方/Shazam/Apple/Musixmatch/Genius/SonicHits等更可靠的完整歌词页；此为非官方转录，可能有个别听写误差，请以唱片内页为准。已打开核实歌名与演唱者。SonicHits有一页误题为I AM A NOISE、内容实为本曲，故未采用。"
    }
  },
  "day-after-tomorrow::Mary": {
    "album": "Day After Tomorrow",
    "album_year": 2008,
    "title": "Mary",
    "category": "C",
    "songwriters": [
      "Patty Griffin"
    ],
    "language": "en",
    "theme_zh": "圣母与所有留下来收拾残局的母亲",
    "interpretation_zh": "Patty Griffin 1998年专辑《Flaming Red》中的作品，写的既是圣母玛利亚，也是所有母亲。玛丽身上覆盖着玫瑰与灰烬、雨水、婴儿与伤口、荒野与污渍——美与痛同时存在。她掀开床单与裹尸布，迎接一个儿子、又失去一个儿子，却始终留下来。耶稣说不能再多留一天，飞过时在她脸上留下一吻，天使在荣耀中歌唱，玛丽却留下来收拾残局。这一笔把神圣叙事拉回日常：伟大不在升天，而在事后默默打扫的人。她如影随形，指纹无处不在。",
    "key_line_original": "Mary stays behind and starts cleaning up",
    "key_line_zh": "玛丽留下来，开始收拾残局",
    "listening_note_zh": "听“留下来收拾”一句：琼唱得极轻，却是全歌最重的地方。",
    "sources": [
      "https://en.wikipedia.org/wiki/Day_After_Tomorrow_(Joan_Baez_album)",
      "https://www.liveabout.com/patty-griffins-best-songs-1322679",
      "https://sonichits.com/video/Patty_Griffin_and_Natalie_Maines/Mary_(Live)"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·覆盖",
        "meaning_zh": "玛丽被玫瑰、灰烬、雨、婴儿、伤口、荒野与污渍覆盖；她掀开床单与裹尸布，迎接又失去儿子，却始终留下。"
      },
      {
        "label_zh": "副歌·告别",
        "meaning_zh": "耶稣说不能再多留一天，飞过时亲吻她的脸；天使在荣耀中歌唱，玛丽留下来收拾残局。"
      },
      {
        "label_zh": "第二段·如影随形",
        "meaning_zh": "她在歌者身后移动，指纹无处不在；无论雪飘、沙移、夜幕退去，她总在那里。"
      },
      {
        "label_zh": "尾段·玫瑰与废墟",
        "meaning_zh": "她又被玫瑰、废墟、秘密、树梢与无言歌唱的鸟覆盖；迎接与失去的循环重现，最后只剩呼唤她的名字。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "SonicHits：Mary（Patty Griffin与Natalie Maines现场版，LyricFind授权）",
      "url": "https://sonichits.com/video/Patty_Griffin_and_Natalie_Maines/Mary_(Live)",
      "provider": "SonicHits",
      "version": "Patty Griffin and Natalie Maines（词曲作者现场版）",
      "language": "en",
      "notes": "未找到琼版可靠页；此为作者本人现场版，歌词与琼版一致，页脚标注LyricFind授权。已打开核实。"
    }
  },
  "day-after-tomorrow::Requiem": {
    "album": "Day After Tomorrow",
    "album_year": 2008,
    "title": "Requiem",
    "category": "C",
    "songwriters": [
      "Eliza Gilkyson"
    ],
    "language": "en",
    "theme_zh": "为逝者与流离失所者的安魂祈祷",
    "interpretation_zh": "Eliza Gilkyson出自2005年专辑《Paradise Hotel》的作品，常被理解为对海啸等灾难后流离失所者的祈祷。歌向圣母玛利亚呼求：家园已毁、亲人被大海夺走，人们在泪海中溺亡，世界被震碎，只能在被遗弃的故土上漂泊。她求玛利亚安抚恐惧、怜悯众人，在灵魂的暗夜里带来安慰，把众人抱在怀中面对悲伤；求她把杯斟满、照亮前路，让葬礼火焰中破碎的梦想者重新完整，让跌出恩典的人被带往更高之处。琼与风琴的极简编配如教堂里的低语。",
    "key_line_original": "Illuminate the path where we are going",
    "key_line_zh": "照亮我们前行的道路",
    "listening_note_zh": "听Steve Earle的风琴如何像教堂管风琴一样托住琼的祈祷，全曲没有高潮，只有恳求。",
    "sources": [
      "https://en.wikipedia.org/wiki/Day_After_Tomorrow_(Joan_Baez_album)",
      "https://www.doubleveeconcerts.nl/artists/joan-baez/",
      "https://www.shazam.com/en-us/song/74472755/requiem"
    ],
    "verse_sections": [
      {
        "label_zh": "开场·家园已毁",
        "meaning_zh": "她呼唤充满恩典的圣母醒来：家园不在了，亲人被大海夺走；求她安抚恐惧、怜悯在泪海中溺亡的人。"
      },
      {
        "label_zh": "第二段·暗夜",
        "meaning_zh": "世界被震碎，人们在被遗弃的故土上漂泊；她求圣母在灵魂的暗夜带来安慰，把众人抱入怀中面对悲伤。"
      },
      {
        "label_zh": "第三段·斟满与照亮",
        "meaning_zh": "她求玛利亚把杯斟至满溢、照亮前路、怜悯众人；葬礼火焰燃烧，每簇火都回到神秘之中。"
      },
      {
        "label_zh": "尾段·使之完整",
        "meaning_zh": "她求圣母让破碎的梦想者与破碎的心重新完整，找到跌出恩典的人、带往更高之处，让众人看见她温柔的脸。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Shazam：Requiem（Eliza Gilkyson原唱版）",
      "url": "https://www.shazam.com/en-us/song/74472755/requiem",
      "provider": "Shazam",
      "version": "Eliza Gilkyson（原唱/词曲作者版）",
      "language": "en",
      "notes": "歌词与琼版一致。已打开核实歌名、演唱者与作者。"
    }
  },
  "day-after-tomorrow::The Lower Road": {
    "album": "Day After Tomorrow",
    "album_year": 2008,
    "title": "The Lower Road",
    "category": "C",
    "songwriters": [
      "Thea Gilmore"
    ],
    "language": "en",
    "theme_zh": "交棒、告别与继续滚动向前",
    "interpretation_zh": "英国歌手Thea Gilmore的作品，她的专辑《Liejacker》里琼与她对唱，本专辑则由Gilmore为琼和声。歌以告别开场：把念珠埋在海边小镇外，把戒指交给Emily，告诉她自己已安宁、已被释放，要继续滚动向前。随后是熟悉的梦魇——孤独的声音变成丧钟，火花长出火焰之舌。歌者说自己已演完自己的角色、要回家了；从杨树果实到金戒指的瘀痕、从远方的血到变老的战争，人们走在孤独寒冷的低路上，却仍要滚动向前，因为每个午夜之后都有日出。",
    "key_line_original": "We will keep rolling on",
    "key_line_zh": "我们将继续滚动向前",
    "listening_note_zh": "听琼与Gilmore两代歌者的声音交叠：这首歌本身就是一次交棒。",
    "sources": [
      "https://en.wikipedia.org/wiki/Day_After_Tomorrow_(Joan_Baez_album)",
      "https://Pennyblackmusic.co.uk/Home/Details?id=15812",
      "https://www.shazam.com/song/1688011739/the-lower-road"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·告别",
        "meaning_zh": "她请人把念珠埋在城外海边，把戒指交给Emily，告诉她自己已安宁、已被释放，要继续滚动向前。"
      },
      {
        "label_zh": "第二段·梦魇",
        "meaning_zh": "她太熟悉那个梦：从孤独的声音变成丧钟，如雨落尘土、枯井里的小骨，火花长出火焰之舌舔向地狱。"
      },
      {
        "label_zh": "第三段·低路",
        "meaning_zh": "她说自己已演完角色、要回家了；无论事情如何发展，从果实到瘀痕、从远方的血到变老的战争，人们走在孤独寒冷的低路上。"
      },
      {
        "label_zh": "尾段·日出",
        "meaning_zh": "众人说已演完各自的角色、要回家了，却仍要滚动向前，因为每个午夜时分之后，总有升起的太阳。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Shazam：The Lower Road（Thea Gilmore原唱版）",
      "url": "https://www.shazam.com/song/1688011739/the-lower-road",
      "provider": "Shazam",
      "version": "Thea Gilmore（原唱/词曲作者版）",
      "language": "en",
      "notes": "Gilmore原版中琼参与对唱；歌词与琼版基本一致，个别词有异（如drill/dream、lower/long）。已打开核实。"
    }
  },
  "day-after-tomorrow::Jericho Road": {
    "album": "Day After Tomorrow",
    "album_year": 2008,
    "title": "Jericho Road",
    "category": "C",
    "songwriters": [
      "Steve Earle"
    ],
    "language": "en",
    "theme_zh": "在耶利哥路上遇见家人与宽恕",
    "interpretation_zh": "Steve Earle出自2007年专辑《Washington Square Serenade》的作品，琼以无伴奏加拍手与和声收尾全专辑，像六十年代她唱的灵歌。歌者走在耶利哥路上，每一里都留下痕迹，夕阳染红金色田野；约书亚攻陷耶利哥、城墙倒塌的故事早已结束，他却还在走。路上他遇见含泪低头的母亲、背负重担的父亲——父亲劝他回头；遇见双手沾血却面容干净的兄弟；遇见抱着陌生婴儿的姐妹，她说要把这孤儿养大，他将来会宽恕所有人。救赎不在城墙倒塌，而在继续走与收留孤儿。",
    "key_line_original": "I'll raise him as my own",
    "key_line_zh": "我会把他当作自己的孩子养大",
    "listening_note_zh": "无伴奏与拍手让全专辑在行走的节奏中结束；听最后逐一呼唤家人的收束。",
    "sources": [
      "https://en.wikipedia.org/wiki/Day_After_Tomorrow_(Joan_Baez_album)",
      "https://www.allmusic.com/album/mw0000794535",
      "https://www.lyricsondemand.com/j/joanbaezlyrics/jerichoroadlyrics.html"
    ],
    "verse_sections": [
      {
        "label_zh": "开场·行走",
        "meaning_zh": "他走在耶利哥路上，走过的每一里都留下痕迹；夕阳在金色田野上沉落，他仍继续走。"
      },
      {
        "label_zh": "第二段·城墙",
        "meaning_zh": "约书亚攻打耶利哥、城墙倒塌的故事人人皆知，但他仍在路上行走——奇迹之后，生活还要继续。"
      },
      {
        "label_zh": "第三段·父母",
        "meaning_zh": "他遇见含泪低头的母亲与背负重担的父亲；他请父亲放下负担，父亲却摇头劝他回头，继续走自己的路。"
      },
      {
        "label_zh": "尾段·兄妹与孤儿",
        "meaning_zh": "兄弟双手沾血却面容干净，姐妹抱着路边捡来的孤儿，说要把他养大、他将来会宽恕所有人；最后逐一呼唤家人。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Lyrics On Demand：Jericho Road（Joan Baez版，非官方转录）",
      "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/jerichoroadlyrics.html",
      "provider": "Lyrics On Demand",
      "version": "Joan Baez",
      "language": "en",
      "notes": "未找到官方/Shazam/Apple/Musixmatch/Genius/SonicHits等更可靠的完整歌词页；此为非官方转录，可能有个别听写误差，请以唱片内页为准。已打开核实歌名与演唱者。"
    }
  },
  "whistle-down-the-wind::Whistle Down the Wind": {
    "album": "Whistle Down the Wind",
    "album_year": 2018,
    "title": "Whistle Down the Wind",
    "category": "C",
    "songwriters": [
      "Tom Waits",
      "Kathleen Brennan"
    ],
    "language": "en",
    "theme_zh": "困守故乡与向风出发",
    "interpretation_zh": "Tom Waits与Kathleen Brennan合写的同名曲，原出自Waits 1992年《Bone Machine》。叙述者一生住在同一地方，梦想远方自由的河流与音乐，却始终没有走远；留下来会生锈，离开又害怕。琼说Waits和她一样阴郁得精致，雨的马车、湿如海的路、永不散场的马戏团等意象直抵她心。作为告别专辑开篇，它既是小镇人物的自画像，也像七十七岁歌者对自己发问：不能再停留，也舍不得离开，最后只能向着风吹口哨上路。",
    "key_line_original": "I can't stay here and I'm scared to leave",
    "key_line_zh": "我不能留在这里，却又害怕离开",
    "listening_note_zh": "听锯琴般的颤音与风琴如何把小镇的停滞感拉长；琼的嗓音比Waits原版柔和，恐惧里多了认命与温情。",
    "sources": [
      "https://en.wikipedia.org/wiki/Whistle_Down_the_Wind_(album)",
      "https://sacksco.com/notes/joan_baez.html",
      "https://www.northcountrypublicradio.org/news/npr/586183696/first-listen-joan-baez-whistle-down-the-wind",
      "https://music.apple.com/au/song/whistle-down-the-wind/1327889193"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·故乡与远梦",
        "meaning_zh": "他在此长大，一生梦想去有自由河流与音乐的地方，却承认自己没活成想象的样子，最远只到小镇路口，像冻在地上。"
      },
      {
        "label_zh": "副歌·两难",
        "meaning_zh": "他说不能留下、又怕离开，请爱人吻他一次；哪怕前路如地狱，也要顺风吹着口哨走。"
      },
      {
        "label_zh": "第二段·停滞的小镇",
        "meaning_zh": "街角巴士、墙上时钟、坏掉的风车拼出无风的日常；他骂过喊过，觉得再待下去会生锈，像尘土里的沉船。"
      },
      {
        "label_zh": "第三段·燃烧的世界",
        "meaning_zh": "红天、比人高的玉米、系在雨马车上的狗、湿如海的道路，世界荒诞而辽阔，反衬他的渺小。"
      },
      {
        "label_zh": "尾段·远方的脸",
        "meaning_zh": "舞曲声越过平原，梦想之地只梦见爱人的脸；他决定乘上那辆通往不眠之城的马车，向风而去。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Apple Music：Whistle Down the Wind（Joan Baez版，含歌词）",
      "url": "https://music.apple.com/au/song/whistle-down-the-wind/1327889193",
      "provider": "Apple Music",
      "version": "Joan Baez",
      "language": "en",
      "notes": "已打开核实歌名、演唱者与作词者Tom Waits、Kathleen Brennan；页面含完整歌词。"
    }
  },
  "whistle-down-the-wind::Be of Good Heart": {
    "album": "Whistle Down the Wind",
    "album_year": 2018,
    "title": "Be of Good Heart",
    "category": "C",
    "songwriters": [
      "Josh Ritter"
    ],
    "language": "en",
    "theme_zh": "无怨无悔的温柔告别",
    "interpretation_zh": "Josh Ritter为琼而写的新歌之一。琼称它是比较温柔体贴的告别歌：没有暗暗指责，没有自以为是，只劝离去的爱人不要背负罪疚、怀着善意上路。叙述者承认自己没有水晶球，看不透对方的秘密与伤疤，也猜想自己可能只是对方人生的一站；即便如此，这段相遇仍值得此后所有孤单。放在告别巡演的专辑里，它不只对恋人说，也像琼对听众说的：若真要告别，就彼此怀着好心，永远如此安好。",
    "key_line_original": "Be of good heart evermore",
    "key_line_zh": "愿你永远怀着一颗好心",
    "listening_note_zh": "注意每段末尾同一句祝福如何从挽留变成放手；风琴与曼陀林衬得告别不苦涩。",
    "sources": [
      "https://en.wikipedia.org/wiki/Whistle_Down_the_Wind_(album)",
      "https://sacksco.com/notes/joan_baez.html",
      "https://www.northcountrypublicradio.org/news/npr/586183696/first-listen-joan-baez-whistle-down-the-wind"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·没有水晶球",
        "meaning_zh": "他从未声称看透一切，只知道这段感情前所未有；若对方真要走，请永远怀着好心。"
      },
      {
        "label_zh": "第二段·夜里的风声",
        "meaning_zh": "野狗与松林的风让他想起远行，任何旅程都会穿过他的思念；对方眼中映着伸向远方的路。"
      },
      {
        "label_zh": "第三段·秘密与伤疤",
        "meaning_zh": "他不知道对方去向，也不必知道；彼此都有秘密与读不懂的伤，过去仍在敲门。"
      },
      {
        "label_zh": "第四段·人生一站",
        "meaning_zh": "他也许只是对方消磨时光的一站，对方也是他的一站；但即便如此，仍值得承受随之而来的孤单。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Pisnicky Akordy：Be Of Good Heart（Josh Ritter版，非官方转录）",
      "url": "https://pisnicky-akordy.cz/josh-ritter/be-of-good-heart?format=pdf",
      "provider": "Pisnicky Akordy",
      "version": "Josh Ritter（原作者）",
      "language": "en",
      "notes": "未找到官方/Shazam/Apple等更可靠的完整歌词页；此为非官方转录，可能有个别听写误差，请以唱片内页为准。已打开核实歌名与作者。"
    }
  },
  "whistle-down-the-wind::Another World": {
    "album": "Whistle Down the Wind",
    "album_year": 2018,
    "title": "Another World",
    "category": "C",
    "songwriters": [
      "Anohni"
    ],
    "language": "en",
    "theme_zh": "生态哀歌与另一个世界",
    "interpretation_zh": "Anohni（原Antony Hegarty）2008年的作品。歌词极简：我需要另一个地方、另一个世界，这个世界快没了；还有太多梦想没见过光。随后是一串告别清单——海、雪、蜜蜂、树木、太阳、动物、鸟鸣与长久亲吻她的风。琼说它黑暗得与美丽等量，若不是这么美，几乎唱不下去；她也自承基本悲观，正学着相信悲观是浪费时间。在告别专辑中，这既是生态警告，也是老人对将要离开的世界逐一说再见，克制得令人心碎。",
    "key_line_original": "I need another world",
    "key_line_zh": "我需要另一个世界",
    "listening_note_zh": "只有吉他与儿子Gabriel Harris的轻敲打击；听她在清单末尾加上“每一个人”时的停顿。",
    "sources": [
      "https://en.wikipedia.org/wiki/Whistle_Down_the_Wind_(album)",
      "https://sacksco.com/notes/joan_baez.html",
      "https://www.northcountrypublicradio.org/news/npr/586183696/first-listen-joan-baez-whistle-down-the-wind",
      "https://www.nprillinois.org/2018-12-28/joan-baezs-music-keeps-providing-the-soundtrack-for-political-struggles"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·需要另一个世界",
        "meaning_zh": "她需要另一个有和平的地方，因为这个世界快要消逝，而许多梦想还没见过光。"
      },
      {
        "label_zh": "第二段·告别自然",
        "meaning_zh": "她将想念海、雪、蜜蜂与一切生长之物，想念树、太阳、动物，以及所有人。"
      },
      {
        "label_zh": "第三段·重述渴望",
        "meaning_zh": "渴望再次出现：需要另一个地方、另一个世界；这个世界已近尾声。"
      },
      {
        "label_zh": "尾段·鸟与风",
        "meaning_zh": "她将想念鸟儿歌唱、想念长久轻吻她的风，最后只反复呼唤另一个世界。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Pisnicky Akordy：Another World（Joan Baez版，非官方转录）",
      "url": "https://pisnicky-akordy.cz/joan-baez/another-world?format=pdf",
      "provider": "Pisnicky Akordy",
      "version": "Joan Baez",
      "language": "en",
      "notes": "未找到官方/Shazam/Apple等更可靠的完整歌词页；此为非官方转录，可能有个别听写误差，请以唱片内页为准。已打开核实歌名与演唱者。"
    }
  },
  "whistle-down-the-wind::Civil War": {
    "album": "Whistle Down the Wind",
    "album_year": 2018,
    "title": "Civil War",
    "category": "C",
    "songwriters": [
      "Joe Henry"
    ],
    "language": "en",
    "theme_zh": "内战隐喻下的分裂与日常",
    "interpretation_zh": "制作人Joe Henry自己的歌，原出自他2007年《Civilians》。它并非直写1860年代南北战争，而是把“内战”变成个人与社会共同的分裂状态：桌上陌生的帽子、圣诞与新年的梦、来扎营的战士、把小小暴民团伙叫作城镇的人们。琼坦言并非每句都懂，但帽子的画面与情感的涌动已足够。NPR说她唱出了疲惫、严峻、愤怒与认命。每一句真理都背着责备、每道光都揭露羞耻——这是告别之年对撕裂美国的冷峻注脚。",
    "key_line_original": "Every truth carries blame",
    "key_line_zh": "每一句真理都背着责备",
    "listening_note_zh": "钢琴推进如缓慢涨潮；不必逐句求解，听意象如何从家庭日常滑向整个国家的对峙。",
    "sources": [
      "https://en.wikipedia.org/wiki/Whistle_Down_the_Wind_(album)",
      "https://sacksco.com/notes/joan_baez.html",
      "https://www.northcountrypublicradio.org/news/npr/586183696/first-listen-joan-baez-whistle-down-the-wind",
      "https://www.smithsonianmag.com/arts-culture/dynamic-and-immersive-interpretation-joan-baezs-civil-war-180968731/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·桌上的帽子",
        "meaning_zh": "他晚归看见一顶不属于对方习惯的帽子，对方起身示范帽子的用途——在内战中活下去的人才懂。"
      },
      {
        "label_zh": "第二段·节日与洪水",
        "meaning_zh": "圣诞清晨与新年被梦淹没又漂走，人们抱着木头与柜门，熬过这场内战。"
      },
      {
        "label_zh": "第三段·战士扎营",
        "meaning_zh": "战士来扎营，全镇都去围观；胜负早已内定，人们仍从两边下注、发誓。"
      },
      {
        "label_zh": "第四段·我们的小镇",
        "meaning_zh": "人们建了又拆，把小小团伙叫作城镇，在门上钉牌祝福自家的小内战。"
      },
      {
        "label_zh": "尾段·真理与羞耻",
        "meaning_zh": "夜船上三只狗的荒诞画面后，她唱每一句真理都背责备、每道光都揭羞耻，进步与偷渡者同行。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "SonicHits：Civil War（Joe Henry原作者版）",
      "url": "https://sonichits.com/video/Henry_(Joe)/Civil_War",
      "provider": "SonicHits",
      "version": "Joe Henry（原作者）",
      "language": "en",
      "notes": "已打开核实歌名、作者Joseph Lee Henry与完整歌词；为原作者版本，与琼版歌词基本一致。"
    }
  },
  "whistle-down-the-wind::The Things That We Are Made Of": {
    "album": "Whistle Down the Wind",
    "album_year": 2018,
    "title": "The Things That We Are Made Of",
    "category": "C",
    "songwriters": [
      "Mary Chapin Carpenter"
    ],
    "language": "en",
    "theme_zh": "记忆、过去与构成我们的事物",
    "interpretation_zh": "Mary Chapin Carpenter 2016年同名专辑的主打歌。琼2017年与她同台时第一次听到，被词、吉他与歌声击倒，几乎不敢翻唱，怕原版已是定本。歌从深夜驾车、夏月如车灯的记忆写起：若过去是另一个国家，我带着证件站在边境；心不在体内又在哪里，家与爱又在哪里。她没有答案，却被放行。副歌反复呼唤亲爱的，最终落到标题——这些记忆、孤独、伤疤与呼吸，正是我们被构成的材料。琼唱得像在清点一生。",
    "key_line_original": "If the past's another country",
    "key_line_zh": "如果过去是另一个国家",
    "listening_note_zh": "十二弦吉他、贝斯与钢琴近乎华尔兹；听副歌每次回来时，亲爱的呼唤如何变得更像自问。",
    "sources": [
      "https://en.wikipedia.org/wiki/Whistle_Down_the_Wind_(album)",
      "https://sacksco.com/notes/joan_baez.html",
      "https://www.northcountrypublicradio.org/news/npr/586183696/first-listen-joan-baez-whistle-down-the-wind"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·夏夜驾车",
        "meaning_zh": "她记得深夜在坑洼路上驾车，追着亮如车灯的夏月；风吹在脸上，那一刻的记忆依然牢固。"
      },
      {
        "label_zh": "副歌·我们由什么构成",
        "meaning_zh": "她反复呼唤亲爱的、我的爱，最后说：这就是构成我们的事物。"
      },
      {
        "label_zh": "第二段·边境与证件",
        "meaning_zh": "她记得活着且不需要救世主的感觉；若过去是另一个国家，她带着证件站在边境，追问心、家与爱在哪里，没有答案却被放行。"
      },
      {
        "label_zh": "第三段·影子与伤疤",
        "meaning_zh": "黄昏时影子的沉默、按步伐认出她的孤独、手肘的伤疤与自己的呼吸，都是构成她的碎片。"
      },
      {
        "label_zh": "尾段·另一种人生",
        "meaning_zh": "她曾渴望换一种人生，直到看见那张脸、夏夜与敞开的门，虽已黯淡却未抹去，终于明白这些记忆的用途。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Shazam：The Things That We Are Made Of（Mary Chapin Carpenter原作者版）",
      "url": "https://www.shazam.com/id-id/song/1082570276/the-things-that-we-are-made-of",
      "provider": "Shazam",
      "version": "Mary Chapin Carpenter（原作者）",
      "language": "en",
      "notes": "已打开核实歌名、原作者与完整歌词；为原作者版本，与琼版歌词基本一致。"
    }
  },
  "whistle-down-the-wind::The President Sang Amazing Grace": {
    "album": "Whistle Down the Wind",
    "album_year": 2018,
    "title": "The President Sang Amazing Grace",
    "category": "C",
    "songwriters": [
      "Zoe Mulford"
    ],
    "language": "en",
    "theme_zh": "查尔斯顿枪击与总统唱圣诗",
    "interpretation_zh": "Zoe Mulford的现代作品，不是圣诗《奇异恩典》本身，而是记述2015年6月查尔斯顿黑人教堂九名信徒遇害后，奥巴马总统在悼念中唱起那首圣诗。歌词以民谣叙事推进：陌生年轻人被迎进祈祷之屋，却拔枪杀人；哀悼者聚集，总统来讲话，镜头转动，全国倾听；但言语无法说尽生者与死者的哀痛，于是那一天、在那个地方，总统唱了《奇异恩典》。琼在电台听到时哭着把车停下。她说奥巴马没有虚张声势或陈词滥调，只是唱了歌。",
    "key_line_original": "No words could say what must be said",
    "key_line_zh": "没有言语能说尽必须说的话",
    "listening_note_zh": "钢琴如圣诗伴奏却极克制；注意最后一次副歌从总统变成我的总统，私人情感悄然加重。",
    "sources": [
      "https://en.wikipedia.org/wiki/Whistle_Down_the_Wind_(album)",
      "https://sacksco.com/notes/joan_baez.html",
      "https://www.northcountrypublicradio.org/news/npr/586183696/first-listen-joan-baez-whistle-down-the-wind",
      "https://www.khsu.org/regional-interests/2021-01-22/the-enduring-power-of-amazing-grace-and-what-it-says-about-american-unity"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·祈祷之屋",
        "meaning_zh": "一个年轻人来到祈祷之屋，人们不问来意便开门迎他；他坐了一小时看似祈祷，却拔枪杀死九位老少。"
      },
      {
        "label_zh": "第二段·哀悼与镜头",
        "meaning_zh": "六月的查尔斯顿，哀悼者聚集，总统来致辞，镜头转动，全国都在听。"
      },
      {
        "label_zh": "副歌·言语不够",
        "meaning_zh": "没有言语能说尽必须对生者与死者说的话，于是那一天、在那个地方，总统唱起《奇异恩典》。"
      },
      {
        "label_zh": "第三段·责备之争",
        "meaning_zh": "人们争论该怪一个人的仇恨、国家的羞耻，还是心灵的疾病，以及伤口如何愈合。"
      },
      {
        "label_zh": "尾段·我的总统",
        "meaning_zh": "副歌重现，最后一句变成我的总统唱了《奇异恩典》，把公共事件收进个人记忆。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Town Common Songs：The President Sang Amazing Grace（Zoe Mulford，非官方）",
      "url": "http://towncommonsongs.org/songs/presidentsang.html",
      "provider": "Town Common Songs",
      "version": "Zoe Mulford（原作者）",
      "language": "en",
      "notes": "未找到官方/Shazam/Apple等更可靠的完整歌词页；此为非官方转录，已打开核实歌名与作者。注意该页在Mulford歌词后附了圣诗《奇异恩典》全文，琼版并不唱那部分。"
    }
  },
  "whistle-down-the-wind::Last Leaf": {
    "album": "Whistle Down the Wind",
    "album_year": 2018,
    "title": "Last Leaf",
    "category": "C",
    "songwriters": [
      "Tom Waits",
      "Kathleen Brennan"
    ],
    "language": "en",
    "theme_zh": "最后一片叶子与不肯退场",
    "interpretation_zh": "Waits与Brennan的另一首，琼说它浪漫怀旧，也让她想到此时的自己。叙述者是树上最后一片叶子：秋天带走了其余的，却带不走我；她见过世间一切，迎接新来的绿叶；自艾森豪威尔时代就在此，甚至活得比他久；抗雪抗雹，像一条退化的尾巴；若树被砍倒，她还会出现在一首歌里。幽默与倔强并存，正是告别巡演中的琼：承认季节已到，却拒绝被秋天收走。NPR称这是她尚未准备交棒的宣言。",
    "key_line_original": "The autumn took the rest but they won't take me",
    "key_line_zh": "秋天带走了其余的，却带不走我",
    "listening_note_zh": "听艾森豪威尔那句的喜剧停顿，以及最后一节退化尾巴的自嘲；笑意之后是宣言。",
    "sources": [
      "https://en.wikipedia.org/wiki/Whistle_Down_the_Wind_(album)",
      "https://sacksco.com/notes/joan_baez.html",
      "https://www.northcountrypublicradio.org/news/npr/586183696/first-listen-joan-baez-whistle-down-the-wind"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·最后一片叶子",
        "meaning_zh": "她是树上最后一片叶子，秋天带走了其余的，却带不走她。"
      },
      {
        "label_zh": "第二段·秋风与新绿",
        "meaning_zh": "秋风吹时别的叶子已飘落地面、抓不住枝头；她什么都见过，并迎接新来的绿叶。"
      },
      {
        "label_zh": "第三段·艾森豪威尔以来",
        "meaning_zh": "人们说她有耐力；她自艾森豪威尔时代就在树上，甚至活得比他更久。"
      },
      {
        "label_zh": "尾段·抗雪抗雹",
        "meaning_zh": "她抵挡雪与雹，像一条退化的尾巴；她会留到永恒，若树被砍倒，她还会出现在一首歌里。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "SonicHits：Last Leaf（Joan Baez版）",
      "url": "https://sonichits.com/video/Joan_Baez/Last_Leaf",
      "provider": "SonicHits",
      "version": "Joan Baez",
      "language": "en",
      "notes": "已打开核实歌名、演唱者、作词者Kathleen Brennan与Thomas Alan Waits及完整歌词。"
    }
  },
  "whistle-down-the-wind::Silver Blade": {
    "album": "Whistle Down the Wind",
    "album_year": 2018,
    "title": "Silver Blade",
    "category": "C",
    "songwriters": [
      "Josh Ritter"
    ],
    "language": "en",
    "theme_zh": "银刃、复仇与六十年书挡",
    "interpretation_zh": "Ritter应琼之请写的民谣式叙事歌，琼称它与首张专辑的《Silver Dagger》构成近六十年生涯的书挡：1960年少女听母亲警告、决定独身；这次少女自己握刃。年轻女仆被贵族青年以爱情与珠宝诱走，在城堡中遭侵犯并被剪下一绺头发羞辱驱赶；她记清银刃位置，趁他转身刺入肋下，亲手掘墓掩埋，夜夜回去看尸骨散尽。最后她只剩记忆：曾把小偷误作爱情，却得到一把银刃。琼唱得冷静，复仇因此更寒。",
    "key_line_original": "Who mistook a thief for love",
    "key_line_zh": "她曾把一个小偷误作爱情",
    "listening_note_zh": "与1960年《Silver Dagger》对照听：刃从母亲手中转到少女自己手中；注意中段吉他间奏。",
    "sources": [
      "https://en.wikipedia.org/wiki/Whistle_Down_the_Wind_(album)",
      "https://sacksco.com/notes/joan_baez.html",
      "https://www.northcountrypublicradio.org/news/npr/586183696/first-listen-joan-baez-whistle-down-the-wind",
      "https://www.nprillinois.org/2018-12-28/joan-baezs-music-keeps-providing-the-soundtrack-for-political-struggles"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·我有一把银刃",
        "meaning_zh": "她有一把骨柄银刃，刃口锋利，如今是她仅有的东西；从前她认识一位骑马吹口哨的贵族青年，马蹄金光闪闪。"
      },
      {
        "label_zh": "第二段·骑马私奔",
        "meaning_zh": "他邀她上马、做他的夫人、远走高飞，以亲吻许诺爱情与少女的幸福，她便跟他走了。"
      },
      {
        "label_zh": "第三段·城堡与羞辱",
        "meaning_zh": "他以承诺与珠宝带她进城堡，却强占了她，又用银刃剪下一绺黑发，命她穿衣离开。"
      },
      {
        "label_zh": "第四段·刺杀与掘墓",
        "meaning_zh": "她记清银刃放处，趁他转身刺入肋下，用匕首在荆棘与丁香处掘墓，埋在连上帝都不知道的地方。"
      },
      {
        "label_zh": "尾段·只剩记忆",
        "meaning_zh": "她夜夜回去，直到尸身化虫、野狗散骨；她只剩女仆的记忆——误把小偷作爱情，却得到一把银刃。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Pisnicky Akordy：Silver Blade（Joan Baez版，非官方转录）",
      "url": "https://pisnicky-akordy.cz/joan-baez/silver-blade?format=pdf",
      "provider": "Pisnicky Akordy",
      "version": "Joan Baez",
      "language": "en",
      "notes": "未找到官方/Shazam/Apple等更可靠的完整歌词页；此为非官方转录，可能有个别听写误差，请以唱片内页为准。已打开核实歌名与演唱者。"
    }
  },
  "whistle-down-the-wind::The Great Correction": {
    "album": "Whistle Down the Wind",
    "album_year": 2018,
    "title": "The Great Correction",
    "category": "C",
    "songwriters": [
      "Eliza Gilkyson"
    ],
    "language": "en",
    "theme_zh": "大纠正、审判与希望",
    "interpretation_zh": "Eliza Gilkyson 2008年《Beautiful World》中的歌。叙述者站在毁灭与恩典的街角，举灯照每个人的脸寻找诚实的人；人们被绑在转动的轮子上，躲避自己的感受。特权之子有他们的神、枪、军队与被选者，但所有人终将在同一个大太阳下燃烧。琼说没有一句没有意义：即使不确定光是否在最暗时最亮，也要伸手开灯、喊到墙倒塌。末段时间将尽，她仍怀希望，为儿女的未来与众人一起扭转列车方向。",
    "key_line_original": "The light burns brightest in the darkest times",
    "key_line_zh": "光在最黑暗的时刻燃烧得最亮",
    "listening_note_zh": "乡村摇摆的节奏托着沉重歌词；听副歌大纠正来临时从审判转为盼望的语气变化。",
    "sources": [
      "https://en.wikipedia.org/wiki/Whistle_Down_the_Wind_(album)",
      "https://sacksco.com/notes/joan_baez.html",
      "https://www.northcountrypublicradio.org/news/npr/586183696/first-listen-joan-baez-whistle-down-the-wind"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·毁灭与恩典的街角",
        "meaning_zh": "她站在毁灭与恩典的街角，厌倦了人类，举灯照每个人的脸寻找诚实的人；人人被绑在轮子上、躲避感受，阴影笼罩大地。"
      },
      {
        "label_zh": "第二段·美国梦的受害者",
        "meaning_zh": "这里的人不懂在美国梦手中受苦的滋味，对特权之子造成的惨景转过身去；他们有神、枪与军队，但所有人将在同一太阳下燃烧。"
      },
      {
        "label_zh": "第三段·历代诗人与圣贤",
        "meaning_zh": "历代热爱奥秘者、诗人与圣贤都说让爱发光，光在最暗时最亮；这是苦涩的终点与针眼，但终点也可能是新开始。"
      },
      {
        "label_zh": "尾段·时间将尽仍怀希望",
        "meaning_zh": "时间快用完，她心里仍有希望，未来在地平线上等着儿女；她不知列车开往何方，但许多人正努力扭转它，要喊到墙倒塌。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "SonicHits：The Great Correction（Joan Baez版）",
      "url": "https://sonichits.com/video/Joan_Baez/The_Great_Correction",
      "provider": "SonicHits",
      "version": "Joan Baez",
      "language": "en",
      "notes": "已打开核实歌名、演唱者与完整歌词。"
    }
  },
  "whistle-down-the-wind::I Wish the Wars Were All Over": {
    "album": "Whistle Down the Wind",
    "album_year": 2018,
    "title": "I Wish the Wars Were All Over",
    "category": "C",
    "songwriters": [
      "Tim Eriksen"
    ],
    "language": "en",
    "theme_zh": "波莉、比利与愿战争结束",
    "interpretation_zh": "署名Tim Eriksen，但根源古老：同类歌可追溯到18世纪，美国革命时期被囚于英国普利茅斯的Timothy Connor手稿中已有相关文本，Roud编号2036；Eriksen自述作了曲、把歌词由碎片拼成，最大一块来自Connor。琼版内页称新词与改编，评论指出歌词与Eriksen版基本相同。因此不能当纯公版处理：传统素材虽旧，Eriksen的曲调与编排、拼贴仍受保护，本站按C类只给大意。深水边波莉哭唱比利为国王出征，她愿女扮男装去寻他，只盼战争全都结束。",
    "key_line_original": "I wish the wars were all over",
    "key_line_zh": "我愿战争全都结束",
    "listening_note_zh": "肠弦吉他如鲁特琴般古老；作为全专辑与录音生涯的收尾，听副歌如何一句比一句轻、却更重。",
    "sources": [
      "https://en.wikipedia.org/wiki/Whistle_Down_the_Wind_(album)",
      "https://sacksco.com/notes/joan_baez.html",
      "https://mainlynorfolk.info/eliza.carthy/songs/iwishthatthewarswereallover.html",
      "https://www.timeriksenmusic.com/soulofthejanuaryhills"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·深水边的波莉",
        "meaning_zh": "深水边菩提树下，漂亮的波莉绞着手歌唱，歌声让整片树林回响：比利离她去为国王打仗，她愿战争全都结束。"
      },
      {
        "label_zh": "第二段·生死相随",
        "meaning_zh": "旁观者惊讶地听她说，无论比利生死都要跟随他；她的歌声如夜莺，云雀与朱顶雀也随之鸣啭。"
      },
      {
        "label_zh": "第三段·拒绝挽留",
        "meaning_zh": "有人劝波莉留下、许她幸福，她说绝不可能，不见到比利永不快乐，只愿战争结束。"
      },
      {
        "label_zh": "尾段·女扮男装寻人",
        "meaning_zh": "她要离开父母，穿上年轻男子的装束，逢人便问比利在哪里、或他躺在哪里，愿战争全都结束。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Pisnicky Akordy：I Wish the Wars Were All Over（Joan Baez版，非官方转录）",
      "url": "https://pisnicky-akordy.cz/joan-baez/i-wish-the-wars-were-all-over?format=pdf",
      "provider": "Pisnicky Akordy",
      "version": "Joan Baez",
      "language": "en",
      "notes": "未找到官方/Shazam/Apple等更可靠的完整歌词页；此为非官方转录，可能有个别听写误差，请以唱片内页为准。已打开核实歌名与演唱者。传统素材古老，但Eriksen的曲调与拼贴编排受保护，故仍按C类处理。"
    }
  },
  "joan-baez-in-concert::Babe, I'm Gonna Leave You": {
    "album": "Joan Baez in Concert",
    "album_year": 1962,
    "title": "Babe, I'm Gonna Leave You",
    "category": "C",
    "songwriters": [
      "Anne Bredon"
    ],
    "language": "en",
    "theme_zh": "离别与远行：明知不舍，仍被公路召唤着独自上路。",
    "interpretation_zh": "这是1962年现场版，琼·贝兹一人一吉他开场，声音清亮而克制。歌中人一面说夏天一到就要离开，一面承认自己其实想留下来，脚步却不由自主朝公路去。矛盾不在恨，而在一种无法安顿的性情：爱是真的，远行也是真的。她唱得越平静，离别的决绝与心软越同时显形，后来这首歌经她传开、又被摇滚乐队唱红，源头正是这份民谣式的坦白。",
    "key_line_original": "Babe, the highway is a-callin'",
    "key_line_zh": "宝贝，公路在召唤我。",
    "listening_note_zh": "留意吉他指弹的滚动感与她对“leave you”的反复，像脚步声；现场版没有乐队烘托，情绪全靠呼吸与停顿。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert",
      "https://en.wikipedia.org/wiki/Babe_I'm_Gonna_Leave_You",
      "https://pisnicky-akordy.cz/joan-baez/babe-i-m-gonna-leave-you?format=pdf"
    ],
    "verse_sections": [
      {
        "label_zh": "开篇·宣告离别",
        "meaning_zh": "叙述者告诉爱人，自己将在夏天来临时离开，语气像早已下定决心。"
      },
      {
        "label_zh": "公路的召唤",
        "meaning_zh": "老公路仿佛在呼唤她向西远行，而且要独自上路，远方成了不可抗拒的力量。"
      },
      {
        "label_zh": "想留却留不住",
        "meaning_zh": "她坦承很想留下，可双脚已经朝公路走去，身体比心更先做出选择。"
      },
      {
        "label_zh": "结尾·必须流浪",
        "meaning_zh": "她承认自己生来要漂泊，只能跟随脚步离去，离别因此带着无奈而非绝情。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Joan Baez 版完整歌词（外部链接）",
      "url": "https://pisnicky-akordy.cz/joan-baez/babe-i-m-gonna-leave-you?format=pdf",
      "provider": "Pisnicky-akordy",
      "version": "Joan Baez",
      "notes": "已打开核实为琼·贝兹版本歌词页（PDF格式）；未找到 Shazam/Musixmatch 的贝兹版页面。"
    }
  },
  "joan-baez-in-concert::Geordie": {
    "album": "Joan Baez in Concert",
    "album_year": 1962,
    "title": "Geordie",
    "category": "A",
    "songwriters": [
      "Traditional (Child 209)"
    ],
    "language": "en",
    "theme_zh": "为爱求情：女子赶赴法庭，请求赦免被判绞刑的乔迪。",
    "interpretation_zh": "这是1962年现场版，贝兹独唱配吉他，把一首古老的英格兰叙事歌唱得像当场讲述。乔迪因偷猎国王的鹿被判死刑，爱人骑马赶去求情，愿以金钱与孩子换他的命，法官却只能摇头。最动人的是尊严：他将被金链绞死，因为他出身高贵、爱过一位贤淑的女子。贝兹不煽情，悲剧在平静叙述中一寸寸逼近，听众仿佛与她一起站在伦敦桥的晨雾里。",
    "key_line_original": "Spare me the life of Geordie",
    "key_line_zh": "请饶乔迪一命。",
    "listening_note_zh": "听她如何用同一旋律推进求情、宣判与告别；现场版的安静让“金链”一节格外刺痛。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert",
      "https://FolkWorld.de/64/e/song1.html",
      "https://www.lizlyle.lofgrens.org/RmOlSngs/RTOS-LifeGeordie.html"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "《Geordie》是 Child 209 号传统叙事歌，英格兰与苏格兰版本众多：苏格兰版常写北方的战斗，英格兰版则写乔迪因偷猎国王的鹿被判绞刑、爱人赶去求情。贝兹所唱接近英格兰流传本。",
      "verse_selection_note_zh": "以下依常见传统文本译出主要段落；不同版本在鹿的数目、地名与结尾上互有出入，不声称逐字等同贝兹现场所唱。",
      "source_url": "https://FolkWorld.de/64/e/song1.html",
      "sections": [
        {
          "heading_zh": "第一段·伦敦桥上",
          "lines": [
            {
              "original": "As I walked out over London Bridge",
              "zh": "我走过伦敦桥，"
            },
            {
              "original": "One misty morning early",
              "zh": "在一个雾蒙蒙的清晨，"
            },
            {
              "original": "I overheard a fair pretty maid",
              "zh": "听见一位美丽的姑娘，"
            },
            {
              "original": "Was lamenting for her Geordie",
              "zh": "正为她的乔迪悲泣。"
            }
          ]
        },
        {
          "heading_zh": "第二段·骑马求情",
          "lines": [
            {
              "original": "Go bridle me my milk-white steed",
              "zh": "去给我备上乳白的骏马，"
            },
            {
              "original": "Go bridle me my pony",
              "zh": "去给我备上我的小马，"
            },
            {
              "original": "I will ride to London's court",
              "zh": "我要骑到伦敦的法庭，"
            },
            {
              "original": "To plead for the life of Geordie",
              "zh": "去为乔迪求一条生路。"
            }
          ]
        },
        {
          "heading_zh": "第三段·他从未伤人",
          "lines": [
            {
              "original": "Ah, my Geordie never stole nor cow nor calf",
              "zh": "啊，我的乔迪从未偷过牛羊，"
            },
            {
              "original": "He never hurted any",
              "zh": "他从未伤害过任何人；"
            },
            {
              "original": "Stole sixteen of the king's royal deer",
              "zh": "只偷了国王的十六头鹿，"
            },
            {
              "original": "And he sold them in Bohenny",
              "zh": "把它们卖到了波亨尼。"
            }
          ]
        },
        {
          "heading_zh": "第四段·愿以一切相换",
          "lines": [
            {
              "original": "Two pretty babies have I born",
              "zh": "我已生下两个可爱的孩子，"
            },
            {
              "original": "The third lies in my body",
              "zh": "第三个还在我的腹中；"
            },
            {
              "original": "I'd freely part with them every one",
              "zh": "我愿舍弃他们每一个，"
            },
            {
              "original": "If you'd spare the life of Geordie",
              "zh": "只要你们饶乔迪一命。"
            }
          ]
        },
        {
          "heading_zh": "第五段·法官的拒绝",
          "lines": [
            {
              "original": "The judge looked over his left shoulder",
              "zh": "法官越过左肩望去，"
            },
            {
              "original": "He said, fair maid, I'm sorry",
              "zh": "他说：姑娘，我很抱歉；"
            },
            {
              "original": "Fair maid, you must be gone",
              "zh": "姑娘，你必须离开，"
            },
            {
              "original": "For I cannot pardon Geordie",
              "zh": "因为我无法赦免乔迪。"
            }
          ]
        },
        {
          "heading_zh": "第六段·金链绞刑",
          "lines": [
            {
              "original": "Ah, my Geordie will be hanged in a golden chain",
              "zh": "啊，我的乔迪将被金链绞死，"
            },
            {
              "original": "This is not the chain of many",
              "zh": "这不是寻常人的锁链；"
            },
            {
              "original": "He was born of king's royal breed",
              "zh": "他生于王室血统，"
            },
            {
              "original": "And lost to a virtuous lady",
              "zh": "却为一位贤淑的女子所失。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-concert::Copper Kettle": {
    "album": "Joan Baez in Concert",
    "album_year": 1962,
    "title": "Copper Kettle",
    "category": "D",
    "songwriters": [
      "Albert Frederick Beddoe"
    ],
    "language": "en",
    "theme_zh": "月光下的私酒：铜壶、玉米醪与自1792年起没交过的威士忌税。",
    "interpretation_zh": "这是1962年现场版，贝兹一人一吉他，把一首歌颂私酿威士忌的歌唱得悠然自得。歌里教人备铜壶铜管、烧山胡桃木的火，躺在杜松树旁看酒罐在月光下慢慢注满；父亲与祖父都酿酒，家里自1792年起没交过威士忌税。它的反叛不喊口号，而是山民式的自给自足与对税吏的轻蔑。贝兹清澈的嗓音让这份“违法”的惬意显得天真，现场听来像一幅月夜小景。",
    "key_line_original": "We ain't paid no whiskey tax since 1792",
    "key_line_zh": "我们自1792年起就没交过威士忌税。",
    "listening_note_zh": "留意每段末尾月光意象的回旋；现场版节奏舒缓，像真的躺在杜松树旁等酒滴满。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert",
      "http://en.wikipedia.org/wiki/Copper_Kettle",
      "https://jonimitchell.com/Music/song.cfm?id=640"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·备好铜壶",
        "meaning_zh": "叙述者劝人弄一口铜壶、一根铜管，装满新制的玉米醪，从此不必再劳苦。"
      },
      {
        "label_zh": "副歌意象·月光酒罐",
        "meaning_zh": "人躺在杜松树旁，月亮明亮，看着酒罐在苍白的月光下一罐罐注满。"
      },
      {
        "label_zh": "第二段·生火的讲究",
        "meaning_zh": "要用山胡桃、梣木与橡木生火，不能用青木或朽木，免得烟味暴露行踪。"
      },
      {
        "label_zh": "第三段·祖传的手艺",
        "meaning_zh": "父亲酿威士忌，祖父也酿；家里自1792年起没交过威士忌税，自豪又挑衅。"
      },
      {
        "label_zh": "结尾·回到铜壶",
        "meaning_zh": "歌曲回到铜壶与月光，私酿成了一种世代相传、悠然自得的生活方式。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词（Joni Mitchell 官方站，外部链接）",
      "url": "https://jonimitchell.com/Music/song.cfm?id=640",
      "provider": "Joni Mitchell 官方网站",
      "version": "Joni Mitchell 版（非贝兹版）",
      "notes": "已打开核实为完整歌词；这是琼妮·米切尔版本，措辞与贝兹版略有出入，未找到可信的贝兹版歌词页。"
    }
  },
  "joan-baez-in-concert::Kumbaya": {
    "album": "Joan Baez in Concert",
    "album_year": 1962,
    "title": "Kumbaya",
    "category": "A",
    "songwriters": [
      "Traditional (African-American spiritual)"
    ],
    "language": "en",
    "theme_zh": "祈求临近：有人哭泣、有人歌唱、有人祈祷时，请主来到身边。",
    "interpretation_zh": "这是1962年现场版，贝兹独唱配吉他，唱一首源自美国东南沿海非裔社群的灵歌。“Kumbaya”意为“请来到这里”，最初是困苦中的人向神发出的呼求：有人哭泣、有人祈祷、有人歌唱，请主临近。后来它成了营火歌，甚至被误解为天真的口号，但贝兹的演唱提醒我们它的根是苦难与盼望。她唱得朴素克制，重复的呼唤像一圈人围坐着彼此扶持，现场的安静正是这首歌的力量。",
    "key_line_original": "Kum ba yah, my Lord, kum ba yah",
    "key_line_zh": "主啊，请来到这里，请来到这里。",
    "listening_note_zh": "不要只当营火歌听；留意她每遍重复时语气的细微变化，现场版的克制让祈求更真切。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert",
      "https://www.classical-music.com/articles/kumbaya-my-lord-lyrics",
      "https://balladindex.org/Ballads/FSWB368D.html"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "《Kumbaya》（又作 Kum ba yah）是非裔美国灵歌，1920年代已在佐治亚与南北卡罗来纳沿海的古拉文化中被记录，标题源于“Come by here”（请来到这里）。它在1950至60年代民歌复兴中广为流传。",
      "verse_selection_note_zh": "以下依最常见的流传文本译出四段；各版本段落次序与“有人……”的意象互有增减，不声称逐字等同贝兹现场所唱。",
      "source_url": "https://www.classical-music.com/articles/kumbaya-my-lord-lyrics",
      "sections": [
        {
          "heading_zh": "第一段·呼求",
          "lines": [
            {
              "original": "Kum ba yah, my Lord, kum ba yah",
              "zh": "主啊，请来到这里，请来到这里；"
            },
            {
              "original": "Kum ba yah, my Lord, kum ba yah",
              "zh": "主啊，请来到这里，请来到这里；"
            },
            {
              "original": "Kum ba yah, my Lord, kum ba yah",
              "zh": "主啊，请来到这里，请来到这里；"
            },
            {
              "original": "O Lord, kum ba yah",
              "zh": "哦主啊，请来到这里。"
            }
          ]
        },
        {
          "heading_zh": "第二段·有人哭泣",
          "lines": [
            {
              "original": "Someone's crying, Lord, kum ba yah",
              "zh": "有人在哭泣，主啊，请来到这里；"
            },
            {
              "original": "Someone's crying, Lord, kum ba yah",
              "zh": "有人在哭泣，主啊，请来到这里；"
            },
            {
              "original": "Someone's crying, Lord, kum ba yah",
              "zh": "有人在哭泣，主啊，请来到这里；"
            },
            {
              "original": "O Lord, kum ba yah",
              "zh": "哦主啊，请来到这里。"
            }
          ]
        },
        {
          "heading_zh": "第三段·有人歌唱",
          "lines": [
            {
              "original": "Someone's singing, Lord, kum ba yah",
              "zh": "有人在歌唱，主啊，请来到这里；"
            },
            {
              "original": "Someone's singing, Lord, kum ba yah",
              "zh": "有人在歌唱，主啊，请来到这里；"
            },
            {
              "original": "Someone's singing, Lord, kum ba yah",
              "zh": "有人在歌唱，主啊，请来到这里；"
            },
            {
              "original": "O Lord, kum ba yah",
              "zh": "哦主啊，请来到这里。"
            }
          ]
        },
        {
          "heading_zh": "第四段·有人祈祷",
          "lines": [
            {
              "original": "Someone's praying, Lord, kum ba yah",
              "zh": "有人在祈祷，主啊，请来到这里；"
            },
            {
              "original": "Someone's praying, Lord, kum ba yah",
              "zh": "有人在祈祷，主啊，请来到这里；"
            },
            {
              "original": "Someone's praying, Lord, kum ba yah",
              "zh": "有人在祈祷，主啊，请来到这里；"
            },
            {
              "original": "O Lord, kum ba yah",
              "zh": "哦主啊，请来到这里。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-concert::What Have They Done to the Rain": {
    "album": "Joan Baez in Concert",
    "album_year": 1962,
    "title": "What Have They Done to the Rain",
    "category": "C",
    "songwriters": [
      "Malvina Reynolds"
    ],
    "language": "en",
    "theme_zh": "最温柔的抗议：核试验的放射性尘埃落进雨里，草与孩子一同消失。",
    "interpretation_zh": "这是1962年现场版，贝兹一人一吉他，唱马尔维娜·雷诺兹反对大气层核试验的歌。她曾称这是自己所知最温柔的抗议歌：旋律像摇篮曲，内容却触目惊心——细雨落下，青草抬头；多年之后草没了，站在雨里的男孩也不见了，雨仍像无助的眼泪落着。没有口号，只有一句反复的追问：他们对雨做了什么？贝兹唱得越轻，控诉越重，现场的寂静里，这首歌成了整张专辑的良心。",
    "key_line_original": "What have they done to the rain?",
    "key_line_zh": "他们对雨做了什么？",
    "listening_note_zh": "留意她把质问唱得几乎像叹息；现场版没有伴奏烘托，温柔与恐怖的反差全靠人声。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert",
      "https://en.wikipedia.org/wiki/What_Have_They_Done_to_the_Rain",
      "https://www.shazam.com/song/1436025477/what-have-they-done-to-the-rain"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·细雨与青草",
        "meaning_zh": "细雨四处落下，青草向着天上的声音抬起头，画面本该纯净美好，却被一句追问打破。"
      },
      {
        "label_zh": "第二段·雨中的男孩",
        "meaning_zh": "一个小男孩站在雨里，那雨年复一年地落；后来草消失了，男孩也不见了。"
      },
      {
        "label_zh": "第三段·带烟的微风",
        "meaning_zh": "微风从天空吹来，树叶点头相迎，可风的眼里带着烟，污染已无处不在。"
      },
      {
        "label_zh": "结尾·反复追问",
        "meaning_zh": "男孩与青草的意象重现，雨像无助的眼泪继续落，问题始终没有答案。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词（Shazam，外部链接）",
      "url": "https://www.shazam.com/song/1436025477/what-have-they-done-to-the-rain",
      "provider": "Shazam",
      "version": "The Searchers 版（非贝兹版）",
      "notes": "已打开核实为完整歌词并标注词作者 Malvina Reynolds；这是 The Searchers 版本，未找到 Shazam 的贝兹版页面。"
    }
  },
  "joan-baez-in-concert::Black Is the Color of My True Love's Hair": {
    "album": "Joan Baez in Concert",
    "album_year": 1962,
    "title": "Black Is the Color of My True Love's Hair",
    "category": "D",
    "songwriters": [
      "Traditional (words)",
      "John Jacob Niles (melody/arrangement)"
    ],
    "language": "en",
    "theme_zh": "痴情的肖像：黑发、玫瑰般的唇，以及爱人走过的每一寸土地。",
    "interpretation_zh": "这是1962年现场版，贝兹独唱配吉他，重唱她首张专辑已唱过的传统情歌。歌词出自阿巴拉契亚传统，流行的旋律则与约翰·雅各布·奈尔斯的改编有关。歌中人不讲故事，只一遍遍描摹爱人：黑发、玫瑰般的唇、最美的脸、最灵巧的手，连她站过的草地都值得爱。没有她，生命空空荡荡，夜里叹息难眠。贝兹的高音清亮如月光，现场版把这份近乎祈祷的痴情唱得纯净而遥远。",
    "key_line_original": "I love the ground whereon she stands",
    "key_line_zh": "我爱她站立的那片土地。",
    "listening_note_zh": "听“三遍 black”的起句如何层层推进；现场版比录音室版更素净，像对着夜色独白。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert",
      "https://en.wikipedia.org/wiki/Black_Is_the_Colour_(Of_My_True_Love%27s_Hair)",
      "https://sonichits.com/video/Joan_Baez/Black_Is_the_Color",
      "https://www.lieder.net/lieder/get_text.html?TextId=25789"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段·黑发与玫瑰唇",
        "meaning_zh": "叙述者描摹爱人的黑发、玫瑰般的唇、最美的脸与最灵巧的手，连她站过的草地都爱。"
      },
      {
        "label_zh": "第二段·她心知肚明",
        "meaning_zh": "他说自己深爱着她，她也完全知晓；他爱她走过的每一寸土地。"
      },
      {
        "label_zh": "第三段·没有她的夜",
        "meaning_zh": "若独自一人，生命将空空荡荡；他会叹息、哭泣，整夜无法入睡。"
      },
      {
        "label_zh": "结尾·无可比拟",
        "meaning_zh": "爱人无可比拟，歌曲回到黑发的意象，像一句不肯结束的告白。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Joan Baez 版完整歌词（外部链接）",
      "url": "https://sonichits.com/video/Joan_Baez/Black_Is_the_Color",
      "provider": "SonicHits",
      "version": "Joan Baez",
      "notes": "已打开核实为琼·贝兹版本完整歌词；词为传统文本，旋律与 John Jacob Niles 的改编有关。"
    }
  },
  "joan-baez-in-concert::Danger Waters": {
    "album": "Joan Baez in Concert",
    "album_year": 1962,
    "title": "Danger Waters",
    "category": "D",
    "songwriters": [
      "Jacob Browne",
      "Arthur S. Alberts"
    ],
    "language": "en",
    "theme_zh": "危险水域：西非风味的呼喊与“抱紧我”的副歌，作者归属仍有不确定处。",
    "interpretation_zh": "这是1962年现场版，贝兹一人一吉他，唱一首带西非色彩的歌。歌中反复呼喊“为什么”，叙述带着克里奥尔风味的片段：给钱、进房间、要回先令，语义跳跃而原始，最后落到副歌——危险的水要来了，宝贝，抱紧我。它的魅力不在叙事完整，而在节奏与呼喊的野性，贝兹平日清澈的嗓音在这里多了几分粗粝与游戏感。词曲署名在不同资料中不完全一致，听时不妨把这份不确定也当作民歌流传的一部分。",
    "key_line_original": "Hold me tight, danger waters coming",
    "key_line_zh": "抱紧我，危险的水要来了。",
    "listening_note_zh": "留意副歌“hold me tight”的推进与呼喊段的对照；现场版的律动感全靠吉他与人声的切分。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert",
      "https://pisnicky-akordy.cz/joan-baez/danger-waters?format=pdf",
      "https://www.allmusic.com/album/joan-baez-in-concert-pt-1-mw0000309384"
    ],
    "verse_sections": [
      {
        "label_zh": "呼喊段·为什么",
        "meaning_zh": "歌中反复呼喊“为什么”，并提到“乌龟男孩”等克里奥尔风味的称呼，情绪先于叙事。"
      },
      {
        "label_zh": "片段一·给与索取",
        "meaning_zh": "叙述跳跃地提到对方一次次给予、自己呼喊求怜，带有民间歌谣的原始直白。"
      },
      {
        "label_zh": "片段二·房间与先令",
        "meaning_zh": "歌词闪过进房间、躺沙发等片段，随后又要求把先令还回来，关系里有交易也有怨气。"
      },
      {
        "label_zh": "副歌·抱紧我",
        "meaning_zh": "危险的水正在逼近，叙述者反复请求对方抱紧自己，恐惧与亲昵交织在一起。"
      },
      {
        "label_zh": "结尾·呼喊重现",
        "meaning_zh": "歌曲回到“为什么”的呼喊，像潮水退去后仍留在耳边的回声。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Joan Baez 版完整歌词（外部链接）",
      "url": "https://pisnicky-akordy.cz/joan-baez/danger-waters?format=pdf",
      "provider": "Pisnicky-akordy",
      "version": "Joan Baez",
      "notes": "已打开核实为琼·贝兹版本歌词页（PDF格式）；转写含克里奥尔风味词句，个别拼写可能与现场所唱有出入。"
    }
  },
  "joan-baez-in-concert::Gospel Ship": {
    "album": "Joan Baez in Concert",
    "album_year": 1962,
    "title": "Gospel Ship",
    "category": "A",
    "songwriters": [
      "Herbert Buffum"
    ],
    "language": "en",
    "theme_zh": "福音之船：乘船穿越天空，告别罪的世界，飞向天国。",
    "interpretation_zh": "这是1962年现场版，贝兹独唱配吉他，把一首南方福音歌唱得明亮轻快。歌中人带来好消息：他要乘上那艘美好的福音船，穿越天空，飞越云霄，一边歌唱一边向世界告别；他等不及了，要以祈祷度日，等船一到就离开罪的世界。贝兹并非福音歌手，却唱出了那种毫无阴霾的笃定，吉他节奏像船桨划水。放在专辑下半场的开头，它为随后的长篇叙事歌带来一束阳光。",
    "key_line_original": "I'm gonna take a trip in the good old gospel ship",
    "key_line_zh": "我要乘上那艘美好的福音船远行。",
    "listening_note_zh": "听副歌的推进感；现场版的轻快与前后叙事歌的沉重形成对照，是专辑的呼吸点。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert",
      "http://www.kendallministries.org/music/the_old_gospel_ship_C.pdf",
      "https://www.allmusic.com/album/joan-baez-in-concert-pt-1-mw0000309384"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "《Gospel Ship》（又作 The Old Gospel Ship）由福音歌曲作者 Herbert Buffum（卒于1939年）所作，1930年代在南方福音歌集《Eternal Joys》中刊行，以“乘船飞天”比喻得救升天，是蓝草福音的常备曲目。",
      "verse_selection_note_zh": "以下依常见福音歌集文本译出三段与副歌；不同演唱版本段落次序互有出入，不声称逐字等同贝兹现场所唱。",
      "source_url": "http://www.kendallministries.org/music/the_old_gospel_ship_C.pdf",
      "sections": [
        {
          "heading_zh": "第一段·好消息",
          "lines": [
            {
              "original": "I have good news to bring",
              "zh": "我有好消息要带来，"
            },
            {
              "original": "And that is why I sing",
              "zh": "这正是我歌唱的缘由；"
            },
            {
              "original": "All my joys with you I'll share",
              "zh": "我要与你们分享我全部的喜悦，"
            },
            {
              "original": "I plan to take a trip",
              "zh": "我打算踏上一段旅程，"
            },
            {
              "original": "In the good old gospel ship",
              "zh": "乘上那艘美好的福音船，"
            },
            {
              "original": "And go sailing through the air",
              "zh": "穿越天空航行。"
            }
          ]
        },
        {
          "heading_zh": "副歌·告别世界",
          "lines": [
            {
              "original": "O, I'm gonna take a trip",
              "zh": "哦，我要踏上旅程，"
            },
            {
              "original": "In the good old gospel ship",
              "zh": "乘上那艘美好的福音船，"
            },
            {
              "original": "I'm going far beyond the sky",
              "zh": "我要去到天空的远方；"
            },
            {
              "original": "O, I'm gonna shout and sing",
              "zh": "哦，我要欢呼歌唱，"
            },
            {
              "original": "Until the heavens ring",
              "zh": "直到天国回响，"
            },
            {
              "original": "While I'm bidding this world goodbye",
              "zh": "向这个世界道别。"
            }
          ]
        },
        {
          "heading_zh": "第二段·等不及",
          "lines": [
            {
              "original": "O, I can scarcely wait",
              "zh": "哦，我简直等不及了，"
            },
            {
              "original": "I know I'll not be late",
              "zh": "我知道我不会迟到，"
            },
            {
              "original": "For I'll spend my time in prayer",
              "zh": "因为我要以祈祷度日；"
            },
            {
              "original": "And when my ship comes in",
              "zh": "当我的船抵达时，"
            },
            {
              "original": "I will leave this world of sin",
              "zh": "我将离开这个罪的世界，"
            },
            {
              "original": "And go sailing through the air",
              "zh": "穿越天空航行。"
            }
          ]
        },
        {
          "heading_zh": "第三段·不要被落下",
          "lines": [
            {
              "original": "If you're ashamed of me",
              "zh": "如果你以我为耻，"
            },
            {
              "original": "You have no cause to be",
              "zh": "你大可不必如此，"
            },
            {
              "original": "For with Christ I am an heir",
              "zh": "因为我与基督同为继承人；"
            },
            {
              "original": "If too much fault you find",
              "zh": "如果你挑剔太多，"
            },
            {
              "original": "You will sure be left behind",
              "zh": "你必将被落下，"
            },
            {
              "original": "While I go sailing through the air",
              "zh": "而我将穿越天空航行。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-concert::The House Carpenter": {
    "album": "Joan Baez in Concert",
    "album_year": 1962,
    "title": "The House Carpenter",
    "category": "A",
    "songwriters": [
      "Traditional (Child 243)"
    ],
    "language": "en",
    "theme_zh": "旧情人的诱惑：抛下木匠丈夫与孩子出海，最终船沉、天堂与地狱在望。",
    "interpretation_zh": "这是1962年现场版，贝兹独唱配吉他，用五分多钟讲完一首 Child 243 号古老叙事歌。旧情人从海上归来，以金冠、绿草与船队诱惑已嫁给木匠的女子；她吻别幼子，随他出海，不久便为孩子哭泣，船也漏水沉没。结尾她望见天堂与地狱的山丘，知道自己去不了天堂。贝兹唱得冷静克制，不评判女主角，悲剧因此更残酷：诱惑、悔恨与惩罚都在同一条旋律里缓缓推进。",
    "key_line_original": "I do weep for my poor wee babe",
    "key_line_zh": "我为我可怜的小宝贝哭泣。",
    "listening_note_zh": "留意她吻别孩子与海上哭泣两处；现场版叙事的耐心是这首长歌成立的关键。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert",
      "https://mudcat.org/@displaysong.cfm?SongID=2724",
      "http://www.bluegrassmessengers.com/25-james-harris-the-daemon-lover.aspx"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "《The House Carpenter》是 Child 243 号叙事歌《James Harris》（又称《The Daemon Lover》）的美国流传本：旧情人在古老版本中带有魔鬼色彩，美国版本则淡化为水手，故事核心始终是女子抛夫弃子出海、船沉身亡。",
      "verse_selection_note_zh": "以下依常见传统文本译出主要段落，略去个别重复句；不同版本在船只数目、地名与结尾警示上互有出入，不声称逐字等同贝兹现场所唱。",
      "source_url": "https://mudcat.org/@displaysong.cfm?SongID=2724",
      "sections": [
        {
          "heading_zh": "第一段·重逢",
          "lines": [
            {
              "original": "Well met, well met, my own true love",
              "zh": "幸会，幸会，我的真爱，"
            },
            {
              "original": "Well met, well met, cried he",
              "zh": "幸会，幸会，他喊道；"
            },
            {
              "original": "I've just returned from the salt, salt sea",
              "zh": "我刚从咸咸的大海归来，"
            },
            {
              "original": "And it's all for the love of thee",
              "zh": "全都是为了爱你。"
            }
          ]
        },
        {
          "heading_zh": "第二段·拒绝金冠",
          "lines": [
            {
              "original": "O I could have married the king's daughter dear",
              "zh": "哦，我本可娶国王的女儿，"
            },
            {
              "original": "And she would have married me",
              "zh": "她也愿意嫁给我；"
            },
            {
              "original": "But I have refused the crown of gold",
              "zh": "但我拒绝了金冠，"
            },
            {
              "original": "And it's all for the sake of thee",
              "zh": "全都是为了你。"
            }
          ]
        },
        {
          "heading_zh": "第三段·她已嫁人",
          "lines": [
            {
              "original": "If you could have married the king's daughter dear",
              "zh": "如果你能娶国王的女儿，"
            },
            {
              "original": "I'm sure you are to blame",
              "zh": "那你实在该受责备；"
            },
            {
              "original": "For I am married to the house carpenter",
              "zh": "因为我已嫁给那位木匠，"
            },
            {
              "original": "And he is a fine young man",
              "zh": "他是个很好的年轻人。"
            }
          ]
        },
        {
          "heading_zh": "第四段·诱惑",
          "lines": [
            {
              "original": "If you'll forsake your house carpenter",
              "zh": "如果你抛下你的木匠，"
            },
            {
              "original": "And come away with me",
              "zh": "跟我一起走，"
            },
            {
              "original": "I'll take you to where the grass grows green",
              "zh": "我带你去青草生长的地方，"
            },
            {
              "original": "On the banks of the sweet Willie",
              "zh": "在甜美的威利河畔。"
            }
          ]
        },
        {
          "heading_zh": "第五段·她的追问",
          "lines": [
            {
              "original": "If I forsake my house carpenter",
              "zh": "如果我抛下我的木匠，"
            },
            {
              "original": "And come away with thee",
              "zh": "跟你一起走，"
            },
            {
              "original": "What have you got to maintain me upon",
              "zh": "你拿什么供养我，"
            },
            {
              "original": "And keep me from slavery",
              "zh": "让我免于为奴？"
            }
          ]
        },
        {
          "heading_zh": "第六段·船队的许诺",
          "lines": [
            {
              "original": "I've six ships sailing on the salt, salt sea",
              "zh": "我有六艘船航行在咸海上，"
            },
            {
              "original": "A-sailing from dry land",
              "zh": "从陆地扬帆而去；"
            },
            {
              "original": "And a hundred and twenty jolly young men",
              "zh": "还有一百二十名快乐的年轻人，"
            },
            {
              "original": "Shall be at thy command",
              "zh": "都将听你号令。"
            }
          ]
        },
        {
          "heading_zh": "第七段·吻别幼子",
          "lines": [
            {
              "original": "She picked up her poor wee babe",
              "zh": "她抱起可怜的小宝贝，"
            },
            {
              "original": "And kisses gave him three",
              "zh": "给了他三个吻，"
            },
            {
              "original": "Saying, stay right here with the house carpenter",
              "zh": "说：就留在这里陪着木匠，"
            },
            {
              "original": "And keep him good company",
              "zh": "好好陪伴他。"
            }
          ]
        },
        {
          "heading_zh": "第八段·海上哭泣",
          "lines": [
            {
              "original": "They had not been at sea two weeks",
              "zh": "他们出海还不到两周，"
            },
            {
              "original": "I'm sure it was not three",
              "zh": "我确信还不到三周，"
            },
            {
              "original": "When this poor maid began to weep",
              "zh": "这可怜的女子开始哭泣，"
            },
            {
              "original": "And she wept most bitterly",
              "zh": "她哭得无比伤心。"
            }
          ]
        },
        {
          "heading_zh": "第九段·为何哭泣",
          "lines": [
            {
              "original": "O do you weep for your gold, he said",
              "zh": "哦，你是为金子哭吗，他说，"
            },
            {
              "original": "Your houses, your land, or your store?",
              "zh": "为你的房子、土地还是店铺？"
            },
            {
              "original": "Or do you weep for your house carpenter",
              "zh": "还是为你的木匠哭泣，"
            },
            {
              "original": "That you never shall see anymore",
              "zh": "那个你再也见不到的人？"
            }
          ]
        },
        {
          "heading_zh": "第十段·为孩子哭泣",
          "lines": [
            {
              "original": "I do not weep for my gold, she said",
              "zh": "我不是为金子哭，她说，"
            },
            {
              "original": "My houses, my land or my store",
              "zh": "不是为房子、土地或店铺；"
            },
            {
              "original": "But I do weep for my poor wee babe",
              "zh": "我是为我可怜的小宝贝哭泣，"
            },
            {
              "original": "That I never shall see anymore",
              "zh": "那个我再也见不到的孩子。"
            }
          ]
        },
        {
          "heading_zh": "第十一段·船沉",
          "lines": [
            {
              "original": "They had not been at sea three weeks",
              "zh": "他们出海还不到三周，"
            },
            {
              "original": "I'm sure it was not four",
              "zh": "我确信还不到四周，"
            },
            {
              "original": "When in their ship there sprang a leak",
              "zh": "船底忽然漏了水，"
            },
            {
              "original": "And she sank to rise no more",
              "zh": "船沉下去，再也没有浮起。"
            }
          ]
        },
        {
          "heading_zh": "第十二段·天堂与地狱",
          "lines": [
            {
              "original": "What hills, what hills are those, my love",
              "zh": "那是什么山，什么山，我的爱，"
            },
            {
              "original": "That are so bright and free",
              "zh": "那样明亮而自由？"
            },
            {
              "original": "Those are the hills of Heaven, my love",
              "zh": "那是天堂的山，我的爱，"
            },
            {
              "original": "But not for you and me",
              "zh": "但不属于你和我。"
            },
            {
              "original": "What hills, what hills are those, my love",
              "zh": "那是什么山，什么山，我的爱，"
            },
            {
              "original": "That are so dark and low",
              "zh": "那样黑暗而低矮？"
            },
            {
              "original": "Those are the hills of Hell, my love",
              "zh": "那是地狱的山，我的爱，"
            },
            {
              "original": "Where you and I must go",
              "zh": "你和我必须去那里。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-concert::Pretty Boy Floyd": {
    "album": "Joan Baez in Concert",
    "album_year": 1962,
    "title": "Pretty Boy Floyd",
    "category": "B",
    "songwriters": [
      "Woody Guthrie"
    ],
    "language": "en",
    "theme_zh": "侠盗与钢笔：大萧条年代，银行与抵押单比枪更能把人赶出家门。",
    "interpretation_zh": "这是1962年现场版，贝兹独唱配吉他，唱伍迪·格思里的名作。她像讲故事一样邀请孩子们围拢，讲俄克拉何马大盗“漂亮男孩”弗洛伊德：因副警长出言侮辱妻子而动手杀人，从此亡命，却为饥饿的农夫付清抵押、给救济家庭送圣诞食品。结尾是全歌的锋芒：有人用六响枪抢劫，有人用钢笔抢劫，而大盗从不把一家人赶出家门。贝兹唱得平静坚定，让这首歌成为对体面之恶的控诉。",
    "key_line_original": "Some will rob you with a fountain pen",
    "key_line_zh": "有些人用钢笔抢劫你。",
    "listening_note_zh": "留意最后两段的语气转折；现场版叙事的耐心让结尾的判语更有分量。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert",
      "https://sonichits.com/video/Joan_Baez/Pretty_Boy_Floyd",
      "https://www.shazam.com/en-us/song/203946331/pretty-boy-floyd"
    ],
    "verse_sections": [
      {
        "label_zh": "开篇·围拢听故事",
        "meaning_zh": "叙述者招呼孩子们围坐，讲俄克拉何马人人皆知的大盗弗洛伊德的故事。"
      },
      {
        "label_zh": "冲突·副警长之死",
        "meaning_zh": "在肖尼镇，副警长当众出言粗鲁、侮辱他的妻子；扭打中弗洛伊德将对方击倒致死。"
      },
      {
        "label_zh": "亡命·罪名加身",
        "meaning_zh": "他逃进树林过着耻辱的生活，俄克拉何马的每桩罪案都被算到他头上。"
      },
      {
        "label_zh": "侠行·农夫的恩人",
        "meaning_zh": "许多饥饿农夫说他付清了他们的抵押、保住了小家；陌生人讨饭后会在餐巾下留下一千美元。"
      },
      {
        "label_zh": "圣诞·给救济家庭的食品",
        "meaning_zh": "圣诞节一车食品送到，附信说：你们说我是大盗、是贼，这是给靠救济过活的家庭的圣诞晚餐。"
      },
      {
        "label_zh": "结尾·枪与钢笔",
        "meaning_zh": "世上有人用六响枪抢劫，有人用钢笔抢劫；但你永远不会看见一个大盗把一家人赶出家门。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "Joan Baez 版完整歌词（外部链接）",
      "url": "https://sonichits.com/video/Joan_Baez/Pretty_Boy_Floyd",
      "provider": "SonicHits",
      "version": "Joan Baez",
      "notes": "已打开核实为琼·贝兹版本完整歌词；词曲为 Woody Guthrie。"
    }
  },
  "joan-baez-in-concert::Lady Mary": {
    "album": "Joan Baez in Concert",
    "album_year": 1962,
    "title": "Lady Mary",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "无望的爱：他是她的整个世界，她对他却什么都不是。",
    "interpretation_zh": "这是1962年现场版，贝兹独唱配吉他，唱一首来历成谜的传统歌，又名《The Sad Song》。他从宏伟的宫殿来到她的小屋门前，话不多，眼神却让她终生难忘；花园里站着冷漠疏离的玛丽夫人，而她确信他本会娶自己，只需一吻为聘。他死后躺在鲜花覆盖的灵床上，她问：我有什么资格做哀悼者？最后她追问灵魂相遇时，自己是否仍对他一无是处。贝兹唱得如梦呓，阶级与爱情的落差在安静中刺痛人心。",
    "key_line_original": "But I was nothing to him",
    "key_line_zh": "可我对他什么都不是。",
    "listening_note_zh": "留意每段末尾同一句的回旋；现场版的梦幻感来自她几乎不加装饰的长音。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert",
      "https://mudcat.org/thread.cfm?threadid=50004"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "《Lady Mary》又名《Palace Grand》或《The Sad Song》，1930年在密苏里被卡尔·桑德堡采录，常见版本源于奥扎克地区的梅·肯尼迪·麦科德；专辑内页曾称其源于詹姆斯一世时代，但确切来历不详，人物身份留给听者想象。",
      "verse_selection_note_zh": "以下依 Digital Tradition 流传文本译出四段；与奥扎克采录本在个别词句上有出入，不声称逐字等同贝兹现场所唱。",
      "source_url": "https://mudcat.org/thread.cfm?threadid=50004",
      "sections": [
        {
          "heading_zh": "第一段·宫殿与小屋",
          "lines": [
            {
              "original": "He came from his palace grand",
              "zh": "他从宏伟的宫殿来，"
            },
            {
              "original": "He came to my cottage door",
              "zh": "来到我的小屋门前；"
            },
            {
              "original": "His words were few but his looks",
              "zh": "他的话不多，可他的眼神"
            },
            {
              "original": "Will linger for ever more",
              "zh": "将永远萦绕不去。"
            },
            {
              "original": "The look in his sad dark eyes",
              "zh": "他忧伤的黑眼睛里的神情，"
            },
            {
              "original": "More tender than words could be",
              "zh": "比言语更温柔；"
            },
            {
              "original": "But I was nothing to him",
              "zh": "可我对他什么都不是，"
            },
            {
              "original": "And he was the world to me",
              "zh": "他却是我的整个世界。"
            }
          ]
        },
        {
          "heading_zh": "第二段·玛丽夫人",
          "lines": [
            {
              "original": "There in her garden she stands",
              "zh": "她站在花园里，"
            },
            {
              "original": "All dressed in fine satin and lace",
              "zh": "身着精美的绸缎与花边；"
            },
            {
              "original": "Lady Mary so cold and so strange",
              "zh": "玛丽夫人如此冷漠疏离，"
            },
            {
              "original": "Who finds in her heart no place",
              "zh": "她的心里没有他的位置。"
            },
            {
              "original": "He knew I would be his bride",
              "zh": "他知道我会成为他的新娘，"
            },
            {
              "original": "With a kiss for a lifetime fee",
              "zh": "只需一吻作为一生的聘礼；"
            },
            {
              "original": "But I was nothing to him",
              "zh": "可我对他什么都不是，"
            },
            {
              "original": "And he was the world to me",
              "zh": "他却是我的整个世界。"
            }
          ]
        },
        {
          "heading_zh": "第三段·灵床",
          "lines": [
            {
              "original": "And now in his palace grand",
              "zh": "如今在他的宏伟宫殿里，"
            },
            {
              "original": "On a flower-strewn bed he lies",
              "zh": "他躺在鲜花覆盖的床上；"
            },
            {
              "original": "His beautiful lids are closed",
              "zh": "他美丽的眼睑已经闭上，"
            },
            {
              "original": "Over his sad dark eyes",
              "zh": "覆着那双忧伤的黑眼睛。"
            },
            {
              "original": "And among the mourners who mourn",
              "zh": "在哀悼的人群中，"
            },
            {
              "original": "Why should I a mourner be",
              "zh": "我有什么资格做哀悼者？"
            },
            {
              "original": "When I was nothing to him",
              "zh": "既然我对他什么都不是，"
            },
            {
              "original": "And he was the world to me",
              "zh": "他却是我的整个世界。"
            }
          ]
        },
        {
          "heading_zh": "第四段·灵魂的追问",
          "lines": [
            {
              "original": "And how will it be with our souls",
              "zh": "我们的灵魂将如何，"
            },
            {
              "original": "When we meet in that spirit land",
              "zh": "当我们在灵界相遇？"
            },
            {
              "original": "What the human heart ne'er knows",
              "zh": "人心从不知晓的事，"
            },
            {
              "original": "Will the spirit then understand",
              "zh": "灵魂到时会明白吗？"
            },
            {
              "original": "Or in some celestial form",
              "zh": "还是在某种天上的形态中，"
            },
            {
              "original": "Will our sorrows repeated be",
              "zh": "我们的悲伤将重演？"
            },
            {
              "original": "Will I still be nothing to him",
              "zh": "我是否仍对他什么都不是，"
            },
            {
              "original": "Though he is the world to me",
              "zh": "尽管他是我的整个世界？"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-concert::Até Amanhã": {
    "album": "Joan Baez in Concert",
    "album_year": 1962,
    "title": "Até Amanhã",
    "category": "D",
    "songwriters": [
      "Traditional (Brazilian)"
    ],
    "language": "pt",
    "theme_zh": "直到明天：一首全程以葡萄牙语演唱的巴西情歌，告别里藏着重逢的盼望。",
    "interpretation_zh": "这是1962年现场版，贝兹一人一吉他，全程用葡萄牙语唱这首巴西情歌，歌名意为“直到明天”。在满是英格兰叙事歌与美国民歌的专辑里，它像一阵南半球的风：旋律轻盈，咬字带着她特有的认真，异国情调并不猎奇，反而显出年轻贝兹对世界各地民歌的好奇与尊重。告别不是终结，而是把相见推迟到明天——这份轻盈的盼望，正是它在沉重叙事歌之间存在的原因。听不懂葡语也没关系，语气本身已经在说再见与期待。",
    "key_line_original": "Até amanhã",
    "key_line_zh": "直到明天。",
    "listening_note_zh": "留意她葡萄牙语的咬字与吉他的轻快律动；未找到可信的同曲完整葡语歌词页，故本站不设歌词外链，以免误链同名歌曲。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert",
      "https://www.allmusic.com/album/joan-baez-in-concert-pt-1-mw0000309384",
      "http://www.traditionalmusic.co.uk/baez/index.html"
    ],
    "verse_sections": [
      {
        "label_zh": "标题·直到明天",
        "meaning_zh": "歌名本身就是告别语：不是永别，而是“直到明天”，把重逢留给下一天。"
      },
      {
        "label_zh": "情歌的底色",
        "meaning_zh": "资料称这是一首巴西情歌，全程以葡萄牙语演唱，情感基调是爱与思念。"
      },
      {
        "label_zh": "告别与盼望",
        "meaning_zh": "在告别的语境里，明天意味着盼望：分离是暂时的，相见值得等待。"
      }
    ],
    "full_translation": null,
    "lyrics_link": null
  },
  "joan-baez-in-concert::Matty Groves": {
    "album": "Joan Baez in Concert",
    "album_year": 1962,
    "title": "Matty Groves",
    "category": "A",
    "songwriters": [
      "Traditional (Child 81)"
    ],
    "language": "en",
    "theme_zh": "通奸与复仇：领主夫人邀马蒂·格罗夫斯回家，丈夫的剑终结了三个人。",
    "interpretation_zh": "这是1962年现场版，贝兹独唱配吉他，用近八分钟唱完整张专辑的压轴长歌。节日清晨，领主夫人在教堂看中年轻的马蒂·格罗夫斯，邀他回家过夜；仆人报信，领主赶回，命他起身决斗——不愿杀一个赤裸的人。马蒂先伤了领主，终被杀死；夫人坦言宁愿亲吻死去的马蒂，也不爱丈夫的荣华，随即被一剑穿心。贝兹唱得不动声色，欲望、荣誉与暴力的连锁在同一旋律中冷酷推进，现场的耐心成就了经典。",
    "key_line_original": "I'd rather kiss one dead Mattie's lips",
    "key_line_zh": "我宁愿亲吻死去的马蒂的唇。",
    "listening_note_zh": "这是全碟最长的一首；留意仆人报信与决斗两处的节奏收紧，现场版叙事张力全靠人声。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert",
      "https://www.contemplator.com/child/mattie.html",
      "https://cdss.org/publications/listen/song-of-the-month/july-2024-matty-groves/"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "《Matty Groves》是 Child 81 号叙事歌《Little Musgrave and Lady Barnard》的流传本，17世纪已有印本，流传于苏格兰、英格兰与美国；领主的名字在各版本中作 Arlen、Arnold、Barnard 等，马蒂的拼写亦有 Matty/Mattie 之别。",
      "verse_selection_note_zh": "长歌在此节译主要段落：略去仆人赶路报信的细节段，保留相遇、邀约、报信、决斗与结局；不声称逐字等同贝兹现场所唱。",
      "source_url": "https://www.contemplator.com/child/mattie.html",
      "sections": [
        {
          "heading_zh": "第一段·节日清晨",
          "lines": [
            {
              "original": "A holiday, a holiday",
              "zh": "节日啊，节日，"
            },
            {
              "original": "The first one of the year",
              "zh": "一年中的第一个节日；"
            },
            {
              "original": "Lord Arlen's wife came into church",
              "zh": "阿伦领主的夫人来到教堂，"
            },
            {
              "original": "The gospel for to hear",
              "zh": "来聆听福音。"
            },
            {
              "original": "And when the meeting it was done",
              "zh": "礼拜结束之后，"
            },
            {
              "original": "She cast her eyes about",
              "zh": "她环顾四周，"
            },
            {
              "original": "And there she saw little Mattie Groves",
              "zh": "看见了小马蒂·格罗夫斯，"
            },
            {
              "original": "Walking in the park",
              "zh": "正在园中散步。"
            }
          ]
        },
        {
          "heading_zh": "第二段·邀约",
          "lines": [
            {
              "original": "Come home with me, little Mattie Groves",
              "zh": "跟我回家吧，小马蒂·格罗夫斯，"
            },
            {
              "original": "Come home with me tonight",
              "zh": "今晚跟我回家；"
            },
            {
              "original": "Come home with me, little Mattie Groves",
              "zh": "跟我回家吧，小马蒂·格罗夫斯，"
            },
            {
              "original": "And sleep with me tonight",
              "zh": "今晚与我同眠。"
            }
          ]
        },
        {
          "heading_zh": "第三段·他的顾虑",
          "lines": [
            {
              "original": "Oh I can't come home, I won't come home",
              "zh": "哦，我不能去，我不会去，"
            },
            {
              "original": "And sleep with you tonight",
              "zh": "今晚与你同眠；"
            },
            {
              "original": "By the rings on your fingers",
              "zh": "从你手指上的戒指，"
            },
            {
              "original": "I can tell you are Lord Arlen's wife",
              "zh": "我看得出你是阿伦领主的夫人。"
            }
          ]
        },
        {
          "heading_zh": "第四段·她的话",
          "lines": [
            {
              "original": "'Tis true I am Lord Arlen's wife",
              "zh": "没错，我是阿伦领主的夫人，"
            },
            {
              "original": "Lord Arlen's not at home",
              "zh": "阿伦领主不在家；"
            },
            {
              "original": "He is out to the far corn fields",
              "zh": "他去了远处的玉米田，"
            },
            {
              "original": "Bringing the yearlings home",
              "zh": "把一岁的小牛赶回家。"
            }
          ]
        },
        {
          "heading_zh": "第五段·仆人报信（节）",
          "lines": [
            {
              "original": "And the servant who was standing by",
              "zh": "站在一旁的仆人，"
            },
            {
              "original": "And hearing what was said",
              "zh": "听见了这番话；"
            },
            {
              "original": "He saw Lord Arlen, he would know",
              "zh": "他发誓要让阿伦领主知道，"
            },
            {
              "original": "Before the sun would set",
              "zh": "在太阳落山之前。"
            }
          ]
        },
        {
          "heading_zh": "第六段·领主站在床前",
          "lines": [
            {
              "original": "Little Mattie Groves, he lay down",
              "zh": "小马蒂·格罗夫斯躺下，"
            },
            {
              "original": "And took a little sleep",
              "zh": "小睡了一会儿；"
            },
            {
              "original": "When he awoke, Lord Arlen",
              "zh": "当他醒来时，阿伦领主"
            },
            {
              "original": "Was standing at his feet",
              "zh": "正站在他的脚边。"
            },
            {
              "original": "Saying, how do you like my feather bed",
              "zh": "说：你喜欢我的羽毛床吗？"
            },
            {
              "original": "And how do you like my sheets",
              "zh": "你喜欢我的床单吗？"
            },
            {
              "original": "And how do you like my lady",
              "zh": "你喜欢我的夫人吗，"
            },
            {
              "original": "Who lies in your arms asleep",
              "zh": "她正睡在你的怀里。"
            }
          ]
        },
        {
          "heading_zh": "第七段·马蒂的回答",
          "lines": [
            {
              "original": "Oh well I like your feather bed",
              "zh": "哦，我喜欢你的羽毛床，"
            },
            {
              "original": "And well I like your sheets",
              "zh": "我喜欢你的床单；"
            },
            {
              "original": "But better I like your lady maid",
              "zh": "但我更喜欢你的夫人，"
            },
            {
              "original": "Who lies in my arms asleep",
              "zh": "她正睡在我的怀里。"
            }
          ]
        },
        {
          "heading_zh": "第八段·起来决斗",
          "lines": [
            {
              "original": "Well get up, get up, Lord Arlen cried",
              "zh": "起来，起来，阿伦领主喊道，"
            },
            {
              "original": "Get up as quick as you can",
              "zh": "尽快起来；"
            },
            {
              "original": "It'll never be said in fair England",
              "zh": "绝不能让人在美丽的英格兰说，"
            },
            {
              "original": "I slew a naked man",
              "zh": "我杀了一个赤裸的人。"
            }
          ]
        },
        {
          "heading_zh": "第九段·武器悬殊",
          "lines": [
            {
              "original": "Oh I won't get up, I won't get up",
              "zh": "哦，我不起来，我不起来，"
            },
            {
              "original": "I can't get up for my life",
              "zh": "我拼了命也起不来；"
            },
            {
              "original": "For you have two long beaten swords",
              "zh": "因为你有两把锻打的长剑，"
            },
            {
              "original": "And I have but a pocket knife",
              "zh": "我只有一把小折刀。"
            }
          ]
        },
        {
          "heading_zh": "第十段·公平的提议",
          "lines": [
            {
              "original": "Well it's true I have two beaten swords",
              "zh": "没错，我有两把锻打的剑，"
            },
            {
              "original": "They cost me deep in the purse",
              "zh": "它们花了我许多钱；"
            },
            {
              "original": "But you will have the better of them",
              "zh": "但你拿更好的一把，"
            },
            {
              "original": "And I will have the worst",
              "zh": "我拿较差的一把。"
            },
            {
              "original": "And you will strike the very first blow",
              "zh": "你先出第一剑，"
            },
            {
              "original": "And strike it like a man",
              "zh": "像个男人那样出剑；"
            },
            {
              "original": "I will strike the very next blow",
              "zh": "我接着出第二剑，"
            },
            {
              "original": "And I'll kill you if I can",
              "zh": "能杀你，我便杀你。"
            }
          ]
        },
        {
          "heading_zh": "第十一段·决斗",
          "lines": [
            {
              "original": "So Mattie struck the very first blow",
              "zh": "于是马蒂刺出第一剑，"
            },
            {
              "original": "And he hurt Lord Arlen sore",
              "zh": "重伤了阿伦领主；"
            },
            {
              "original": "Lord Arlen struck the very next blow",
              "zh": "阿伦领主刺出第二剑，"
            },
            {
              "original": "And Mattie struck no more",
              "zh": "马蒂再也无法出剑。"
            }
          ]
        },
        {
          "heading_zh": "第十二段·夫人的选择",
          "lines": [
            {
              "original": "And then Lord Arlen he took his wife",
              "zh": "然后阿伦领主拉过他的夫人，"
            },
            {
              "original": "He sat her on his knee",
              "zh": "让她坐在膝上，"
            },
            {
              "original": "Saying, who do you like the best of us",
              "zh": "说：我们之中你最喜欢谁，"
            },
            {
              "original": "Mattie Groves or me",
              "zh": "马蒂·格罗夫斯还是我？"
            },
            {
              "original": "And then spoke up his own dear wife",
              "zh": "他的夫人开口了，"
            },
            {
              "original": "Never heard to speak so free",
              "zh": "从未听她说得如此坦率："
            },
            {
              "original": "I'd rather kiss one dead Mattie's lips",
              "zh": "我宁愿亲吻死去的马蒂的唇，"
            },
            {
              "original": "Than you and your finery",
              "zh": "也不爱你和你的荣华。"
            }
          ]
        },
        {
          "heading_zh": "第十三段·结局",
          "lines": [
            {
              "original": "Lord Arlen he jumped up",
              "zh": "阿伦领主跳了起来，"
            },
            {
              "original": "And loudly he did bawl",
              "zh": "大声怒吼；"
            },
            {
              "original": "He stuck his wife right through the heart",
              "zh": "他一剑刺穿夫人的心，"
            },
            {
              "original": "And pinned her against the wall",
              "zh": "把她钉在墙上。"
            },
            {
              "original": "A grave, a grave, Lord Arlen cried",
              "zh": "一座坟，一座坟，阿伦领主喊道，"
            },
            {
              "original": "To put these lovers in",
              "zh": "把这对恋人放进去；"
            },
            {
              "original": "But bury my lady at the top",
              "zh": "但把我的夫人葬在上面，"
            },
            {
              "original": "For she was of noble kin",
              "zh": "因为她出身高贵。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-concert-part-2::Once I Had a Sweetheart": {
    "album": "Joan Baez in Concert, Part 2",
    "album_year": 1963,
    "title": "Once I Had a Sweetheart",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "曾经有过爱人，如今一无所有：梦里重逢，醒来泪涌，只能远走天涯去寻找。",
    "interpretation_zh": "这首传统哀歌在英美民间流传，词句与旋律都有多种异文，贝兹1964年的歌集也收了它，并把它放在现场专辑的开场。歌的结构极简：失去、梦见、醒来、远行，每节重复首尾两句，像人在原地打转。所谓“远走英格兰、法兰西和西班牙”，与其说是寻找，不如说是把余生交给漂泊。1963年现场版只有她一人一琴，开场不热场、先把听众带进丧失里，这是早期贝兹的标志性姿态：悲伤不是装饰，而是诚实。",
    "key_line_original": "Once I had a sweetheart, now I have none",
    "key_line_zh": "我曾有过一个爱人，如今一个也没有了。",
    "listening_note_zh": "听每节重复句的细微差别：同一句唱第二遍时更像自言自语；现场的安静让呼吸声都成了节拍。",
    "sources": [
      "https://archive.thesession.org/tunes/23310/",
      "https://www.music-for-music-teachers.com/once-i-had-a-sweetheart.html",
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert,_Part_2"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统民歌，英美两地都有流传，异文众多：有的版本写爱人被劝去参战而死，贝兹所唱的是更凝练的哀歌片段，只保留失去、梦见、醒来与远行四节，末尾再回到第一节。歌中爱人的性别随演唱者而变，贝兹唱的是“他已离我而去”。本站按贝兹演唱的传统文本翻译。",
      "verse_selection_note_zh": "按贝兹版四节译出，结尾重唱第一节只在说明中交代、不重复排版；个别词句（如 sorrow and moan / mourn）在不同传统文本中有异文。",
      "source_url": "https://archive.thesession.org/tunes/23310/",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Once I had a sweetheart, and now I have none",
              "zh": "我曾有过一个爱人，如今一个也没有了，"
            },
            {
              "original": "Once I had a sweetheart, and now I have none",
              "zh": "我曾有过一个爱人，如今一个也没有了；"
            },
            {
              "original": "He's gone and leave me, he's gone and leave me",
              "zh": "他走了，离开了我，他走了，离开了我，"
            },
            {
              "original": "He's gone and leave me to sorrow and moan",
              "zh": "他走了，留下我独自悲伤哀叹。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Last night in sweet slumber I dreamed I did see",
              "zh": "昨夜在甜美的睡梦中，我梦见"
            },
            {
              "original": "Last night in sweet slumber I dreamed I did see",
              "zh": "昨夜在甜美的睡梦中，我梦见"
            },
            {
              "original": "My own precious jewel sat smiling by me",
              "zh": "我珍爱的宝贝坐在我身旁微笑，"
            },
            {
              "original": "My own precious jewel sat smiling by me",
              "zh": "我珍爱的宝贝坐在我身旁微笑。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "And when I awakened I found it not so",
              "zh": "而当我醒来，才发现那不是真的，"
            },
            {
              "original": "And when I awakened I found it not so",
              "zh": "而当我醒来，才发现那不是真的；"
            },
            {
              "original": "My eyes like some fountain with tears overflow",
              "zh": "我的眼睛像泉眼一样，泪水满溢，"
            },
            {
              "original": "My eyes like some fountain with tears overflow",
              "zh": "我的眼睛像泉眼一样，泪水满溢。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "I'll venture through England, through France and through Spain",
              "zh": "我要闯荡英格兰、法兰西和西班牙，"
            },
            {
              "original": "I'll venture through England, through France and through Spain",
              "zh": "我要闯荡英格兰、法兰西和西班牙，"
            },
            {
              "original": "All my life I will venture the watery main",
              "zh": "我一生都要在汪洋大海上漂泊，"
            },
            {
              "original": "All my life I will venture the watery main",
              "zh": "我一生都要在汪洋大海上漂泊。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-concert-part-2::Jack-a-Roe": {
    "album": "Joan Baez in Concert, Part 2",
    "album_year": 1963,
    "title": "Jack-a-Roe",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "伦敦富商之女女扮男装追随水手爱人出海，在战场上找到重伤的他，救活他并与他成婚。",
    "interpretation_zh": "这首传统叙事歌又名《Jack Monroe》《Jack Went A-Sailing》，属于“女扮男装的女水手/女兵”歌谣家族，美国歌片可追溯到1830年前后，苏格兰采集记录也很多。它难得有个圆满结局：姑娘不等待、不殉情，而是换上男装亲自去找人，还当面回敬船长的质疑——腰细手指小，照样不怕炮火。贝兹1963年现场唱得轻快明亮，叙事推进像讲故事，听众的反应也让这份机智更鲜活。它提醒人：传统歌里的女性并不总是受害者。",
    "key_line_original": "They call me Jack-a-Roe",
    "key_line_zh": "他们叫我杰克-阿-罗。",
    "listening_note_zh": "留意船长盘问与姑娘回敬那两节的对话感，贝兹用语气而不是变声来分角色。",
    "sources": [
      "https://www.contemplator.com/england/jackroe.html",
      "https://www.whitegum.com/songfile/JACKAROE.HTM",
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert,_Part_2"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统叙事民谣，又名 Jack Monroe、Jackie Monroe、Jack Went A-Sailing 等，Roud 编号268；美国歌片约1830年已有，塞西尔·夏普在美国南方阿巴拉契亚采集到多个版本。有些版本还有父亲威胁把女儿关进地牢的段落，贝兹版省略了，故事更紧凑。本站按贝兹演唱的传统文本翻译。",
      "verse_selection_note_zh": "按贝兹版十个短节合并为五节排版，每节两小节；人名拼写 Jackaroe/Jack-a-Roe 各本不一，本站用专辑曲名拼法。",
      "source_url": "https://www.contemplator.com/england/jackroe.html",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "There was a wealthy merchant, in London he did dwell",
              "zh": "从前有个富商，住在伦敦城里，"
            },
            {
              "original": "He had a lovely daughter, the truth to you I'll tell",
              "zh": "他有个可爱的女儿，我对你们说真话，"
            },
            {
              "original": "Oh the truth to you I'll tell",
              "zh": "啊，我对你们说真话。"
            },
            {
              "original": "She had sweethearts a-plenty and men of high degree",
              "zh": "追求她的人很多，不乏身份高贵的人，"
            },
            {
              "original": "There was none but Jack the sailor, her true love e'er could be",
              "zh": "可除了水手杰克，没有谁能是她的真爱，"
            },
            {
              "original": "Oh her true love e'er could be",
              "zh": "啊，没有谁能是她的真爱。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Now Jackie's gone a-sailing with trouble on his mind",
              "zh": "如今杰基出海去了，心里满是忧愁，"
            },
            {
              "original": "To leave his native country and his darling girl behind",
              "zh": "要离开故乡，把心爱的姑娘留在身后，"
            },
            {
              "original": "Oh, his darling girl behind",
              "zh": "啊，把心爱的姑娘留在身后。"
            },
            {
              "original": "She went into a tailor shop and dressed in men's array",
              "zh": "她走进裁缝铺，换上男人的装束，"
            },
            {
              "original": "And stepped on board a vessel to convey herself away",
              "zh": "登上一艘船，把自己送往远方，"
            },
            {
              "original": "Oh, to convey herself away",
              "zh": "啊，把自己送往远方。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Before you step on board, sir, your name I'd like to know",
              "zh": "“先生，上船之前，我想知道你的名字。”"
            },
            {
              "original": "She smiled all in her countenance, they call me Jack-a-Roe",
              "zh": "她满脸含笑：“他们叫我杰克-阿-罗，"
            },
            {
              "original": "Oh, they call me Jack-a-Roe",
              "zh": "啊，他们叫我杰克-阿-罗。”"
            },
            {
              "original": "Your waist is light and slender, your fingers are neat and small",
              "zh": "“你的腰肢轻盈纤细，手指灵巧又小，"
            },
            {
              "original": "Your cheeks too red and rosy to face the cannonball",
              "zh": "脸颊太红润，不像是能面对炮弹的人，"
            },
            {
              "original": "Oh, to face the cannonball",
              "zh": "啊，不像是能面对炮弹的人。”"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "I know my waist is slender, my fingers neat and small",
              "zh": "“我知道我腰肢纤细，手指灵巧又小，"
            },
            {
              "original": "But it would not make me tremble to see ten thousand fall",
              "zh": "可就算看见一万人倒下，我也不会发抖，"
            },
            {
              "original": "Oh, to see ten thousand fall",
              "zh": "啊，就算看见一万人倒下。”"
            },
            {
              "original": "The war soon being over, they hunted all around",
              "zh": "战争很快结束了，他们四处搜寻，"
            },
            {
              "original": "And among the dead and dying her darling boy she found",
              "zh": "在死者和垂死者中间，她找到了心爱的人，"
            },
            {
              "original": "Oh, her darling boy she found",
              "zh": "啊，她找到了心爱的人。"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "She picked him up all in her arms and carried him to the town",
              "zh": "她把他抱在怀里，带他回到镇上，"
            },
            {
              "original": "And sent for a physician who quickly healed his wounds",
              "zh": "请来医生，很快治好了他的伤，"
            },
            {
              "original": "Oh, who quickly healed his wounds",
              "zh": "啊，很快治好了他的伤。"
            },
            {
              "original": "This couple they got married, and well they did agree",
              "zh": "这对恋人结了婚，过得十分和美，"
            },
            {
              "original": "This couple they got married, so why not you and me",
              "zh": "这对恋人结了婚，那你和我为什么不呢？"
            },
            {
              "original": "Oh, so why not you and me",
              "zh": "啊，你和我为什么不呢？"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-concert-part-2::Don't Think Twice It's Alright": {
    "album": "Joan Baez in Concert, Part 2",
    "album_year": 1963,
    "title": "Don't Think Twice It's Alright",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "分手之歌：别再想了，没关系——温柔的告别里藏着一句句不动声色的责备。",
    "interpretation_zh": "这是贝兹专辑里第一次出现迪伦的歌，1963年现场版甚至早于许多听众认识迪伦本人。歌词四节，每节以“别再想了，没关系”收尾，表面宽慰，实则层层算账：你不懂、你不说话、你要我的灵魂、你浪费了我的时间。旋律开头借自传统歌，个别句子也来自保罗·克莱顿的歌，迪伦把民谣的现成材料拧成了极私人的告别。贝兹唱得比迪伦更清亮克制，责备因此更冷：她不哭诉，只是转身走进黎明。",
    "key_line_original": "Don't think twice, it's all right",
    "key_line_zh": "别再想了，没关系。",
    "listening_note_zh": "听每节最后一句的语气变化：从安慰到讥讽再到决绝，同一句话四种温度。",
    "sources": [
      "https://www.bobdylan.com/songs/dont-think-twice-its-all-right/",
      "https://en.wikipedia.org/wiki/Don%27t_Think_Twice,_It%27s_All_Right",
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert,_Part_2"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "别再坐着纳闷为什么了，反正你到现在还不懂；公鸡破晓啼叫时，你望向窗外，我已经走了——是你让我踏上旅途。别再想了，没关系。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "别再为我点灯了，那灯光我从未真正见过，我已在路的阴暗一侧。本希望你做点什么让我改变主意，可我们反正从来没好好说过话。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "别再像从前那样呼唤我的名字，我已经听不见了。走在路上我一路想：我曾爱过一个女人，我给了她我的心，她却想要我的灵魂。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "我要走上那条漫长孤寂的路，去向不明；“再见”太郑重，就说一声珍重吧。我不是说你待我不好，只是你浪费了我宝贵的时间。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Bob Dylan 官方站）",
      "url": "https://www.bobdylan.com/songs/dont-think-twice-its-all-right/",
      "provider": "Bob Dylan 官方站",
      "version": "Bob Dylan 原版歌词页",
      "notes": "贝兹1963年现场版歌词与迪伦原版大体相同，个别词句（如首节语序、末节开头）有出入；Shazam 上贝兹版为1995年与 Indigo Girls 的现场版，故优先链接迪伦官方歌词页。"
    }
  },
  "joan-baez-in-concert-part-2::We Shall Overcome": {
    "album": "Joan Baez in Concert, Part 2",
    "album_year": 1963,
    "title": "We Shall Overcome",
    "category": "D",
    "songwriters": [
      "Traditional",
      "Zilphia Horton",
      "Guy Carawan",
      "Frank Hamilton",
      "Pete Seeger"
    ],
    "language": "en",
    "theme_zh": "民权运动的颂歌：我们终将克服、手牵手同行、和平生活、获得自由——而且我们不害怕。",
    "interpretation_zh": "这首歌源于黑人福音歌与劳工歌，经泽尔菲娅·霍顿、皮特·西格、盖伊·卡拉万等人传唱改编，成为民权运动的标志。贝兹这一版1963年5月录于伯明翰的迈尔斯学院，正是民权示威者遭大规模逮捕的那一天，所以它不只是演唱，而是身在现场的见证。版权上，美国法院2017年认定其核心词曲与更早的公版版本差异太小、不足以构成新版权，2018年和解后出版方承诺不再主张权利，核心部分在美国可视为公版；但改编层与各国情况仍有不确定性，本站谨慎按受保护歌曲的方式处理，只给大意与外链，不刊全文。",
    "key_line_original": "We shall overcome some day",
    "key_line_zh": "我们终有一天会克服一切。",
    "listening_note_zh": "听现场的合唱感与贝兹领唱的克制：这不是独唱炫技，而是带一群人一起唱的歌。",
    "sources": [
      "https://www.smithsonianmag.com/smart-news/copyright-struck-down-we-shall-overcome-180964865/",
      "https://cspd.law.duke.edu/publicdomainday/shrinking/",
      "https://www.african-american-civil-rights.org/we-shall-overcome/",
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert,_Part_2"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "我们终将克服，终有一天会克服；内心深处我确信，我们终有一天会克服。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "我们将手牵手同行，终有一天；内心深处我确信，我们终有一天会克服。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "我们将和平地生活，终有一天；内心深处我确信，我们终有一天会克服。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "我们都将获得自由，终有一天；内心深处我确信，我们终有一天会克服。"
      },
      {
        "label_zh": "第五节",
        "meaning_zh": "我们不害怕——不是将来，就是今天；内心深处我确信，我们终有一天会克服。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/us/album/battle-hymn-of-the-republic/712154726?i=712154836",
      "provider": "Apple Music",
      "version": "Joan Baez 1963 现场专辑版",
      "notes": "未找到可信的 Shazam/Musixmatch/Genius 单曲歌词页，故诚实标注为 Apple Music 本专辑页兜底，请在专辑内点开《We Shall Overcome》查看歌词。注：本曲核心词曲在美国经2017年判决与2018年和解后已可视为公版，但改编层仍有不确定性，本站仍以外链方式提供全文。专辑原署名为 Guy Carawan、Lee Hamilton、Zilphia Horton、Pete Seeger，其中 Hamilton 一般认为应为 Frank Hamilton。"
    }
  },
  "joan-baez-in-concert-part-2::Portland Town": {
    "album": "Joan Baez in Concert, Part 2",
    "album_year": 1963,
    "title": "Portland Town",
    "category": "C",
    "songwriters": [
      "Derroll Adams"
    ],
    "language": "en",
    "theme_zh": "生在波特兰、结婚生子，孩子却被送上战场，一个也没回来——极简的反战歌。",
    "interpretation_zh": "德罗尔·亚当斯生于俄勒冈州波特兰，1953年前后先因失去孩子写下这首歌的雏形，又遇见一对在朝鲜战争中失去独子的老夫妇，便把私人悲痛改成了战争叙事。歌词只有出生、结婚、生子、孩子被送去打仗、再也没有孩子几句，重复的“是的，我是/我有/我没有”像敲钉子。麦卡锡主义年代这样的歌并不受欢迎，后来经芭芭拉·戴恩、贝兹、金斯顿三重唱等传开。贝兹1963年现场版不煽情，越平静越残忍：一个人的整个人生，被战争一句话抹掉。",
    "key_line_original": "Ain't got no kids no more",
    "key_line_zh": "我再也没有孩子了。",
    "listening_note_zh": "听重复句从自豪滑向空无：同样的句式，最后一遍什么都不剩了。",
    "sources": [
      "https://www.derrolladams.org/en/biography.html",
      "https://www.theballadeers.com/fc/fc_2002_banjoman.htm",
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert,_Part_2"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "我生在波特兰镇，是的，我就生在波特兰镇。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "我在波特兰镇结了婚，是的，我结了婚。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "我有了孩子，一个、两个、三个，是的，我有了三个孩子。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "他们把孩子送去打仗，我再也没有孩子了，不，一个也没有了。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "我生在波特兰镇，是的，我就生在波特兰镇——故事回到起点，人却回不来了。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/us/album/battle-hymn-of-the-republic/712154726?i=712154836",
      "provider": "Apple Music",
      "version": "Joan Baez 1963 现场专辑版",
      "notes": "未找到可信的 Shazam/Musixmatch/Genius 单曲歌词页，故诚实标注为 Apple Music 本专辑页兜底，请在专辑内点开《Portland Town》查看歌词。"
    }
  },
  "joan-baez-in-concert-part-2::Queen of Hearts": {
    "album": "Joan Baez in Concert, Part 2",
    "album_year": 1963,
    "title": "Queen of Hearts",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "红桃皇后遇上黑桃A式的悲伤：年轻人很多，真心人很少；她愿抛下亲人财产跟他走。",
    "interpretation_zh": "这首传统歌Roud编号3195，萨拜因·巴林-古尔德1894年在英格兰西南部采集到，曲调被认为有17世纪的味道，歌片版本可追溯到1820年前后。扑克牌的比喻开场即定调：她是红桃皇后，他是带来悲伤的A，今天在、明天走。歌里没有情节推进，只有爱的宣言层层加码——金银满山也数不下去、亲人全可抛下、家产仆人也不要。贝兹1963年现场版短而浓，哀婉的旋律让这份决绝听起来既浪漫又危险：她明知他靠不住，还是要跟他走。",
    "key_line_original": "If my love leave me, what shall I do",
    "key_line_zh": "如果我的爱人离开我，我该怎么办？",
    "listening_note_zh": "听开场扑克比喻与结尾重唱的呼应：宣言说得再满，问题始终没有答案。",
    "sources": [
      "https://en.wikipedia.org/wiki/Queen_of_Hearts_(Joan_Baez_song)",
      "https://mainlynorfolk.info/martin.carthy/songs/thequeenofhearts.html",
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert,_Part_2"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统民歌，Roud 3195。巴林-古尔德1894年采集并收入《Songs of the West》，认为曲调可能源于17世纪复辟时期；1820年前后的伦敦歌片已有相近文本，有些版本还有父亲把爱人送上船、爱人死于炮弹的结尾。贝兹版只唱爱的宣言部分并重唱首节。本站按贝兹演唱的传统文本翻译。",
      "verse_selection_note_zh": "按贝兹版四节译出，结尾重唱第一节只在说明中交代；不同传统文本在节次与个别词句上有异文。",
      "source_url": "https://mainlynorfolk.info/martin.carthy/songs/thequeenofhearts.html",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "To the Queen of Hearts he's the Ace of Sorrow",
              "zh": "对红桃皇后来说，他是悲伤的A，"
            },
            {
              "original": "He's here today and he's gone tomorrow",
              "zh": "他今天在这里，明天就走了；"
            },
            {
              "original": "Young men are plenty but sweethearts few",
              "zh": "年轻人很多，真心爱人却很少，"
            },
            {
              "original": "If my love leave me, what shall I do",
              "zh": "如果我的爱人离开我，我该怎么办？"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Had I the store in yonder mountain",
              "zh": "就算我拥有远山里的宝藏，"
            },
            {
              "original": "Where gold and silver is there for counting",
              "zh": "那里有数不清的金银，"
            },
            {
              "original": "I could not count for thought of thee",
              "zh": "我也无心去数，因为满脑子都是你，"
            },
            {
              "original": "My eyes so full I could not see",
              "zh": "我的眼睛噙满泪水，什么也看不见。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "I love my father, I love my mother",
              "zh": "我爱我的父亲，我爱我的母亲，"
            },
            {
              "original": "I love my sister, I love my brother",
              "zh": "我爱我的姐妹，我爱我的兄弟，"
            },
            {
              "original": "I love my friends and relatives too",
              "zh": "我也爱我的朋友和亲戚，"
            },
            {
              "original": "I'll forsake them all and go with you",
              "zh": "但我愿抛下他们所有人，跟你走。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "My father left me both house and land",
              "zh": "父亲留给我房屋和土地，"
            },
            {
              "original": "And servants many at my command",
              "zh": "还有许多仆人听我差遣；"
            },
            {
              "original": "At my commandment they ne'er shall be",
              "zh": "可他们再也不会听我差遣了，"
            },
            {
              "original": "I'll forsake them all for to follow thee",
              "zh": "我愿抛下这一切，只为追随你。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-concert-part-2::Manhã de Carnaval / Te Ador": {
    "album": "Joan Baez in Concert, Part 2",
    "album_year": 1963,
    "title": "Manhã de Carnaval / Te Ador",
    "category": "D",
    "songwriters": [
      "Luiz Bonfá",
      "Antônio Maria",
      "Traditional"
    ],
    "language": "pt",
    "theme_zh": "狂欢节的清晨：阳光照亮每一颗心，爱情回来了；紧接着是传统小曲《我崇拜你》，爱在身上留下印记。",
    "interpretation_zh": "本站把这两首按专辑原样计作一轨。前半是路易斯·邦法作曲、安东尼奥·玛丽亚作词的《狂欢节清晨》，因1959年电影《黑人奥菲欧》传遍世界，是最早走出巴西的巴萨诺瓦之一；英文版《A Day in the Life of a Fool》是另填的词，与葡语原词无关。贝兹先哼唱再唱葡语原词，后半接上传统小曲《Te Ador》（我崇拜你），反复咏叹爱在身上留下的印记。1963年现场版里，一把吉他、一副嗓子，把里约的清晨搬进了美国音乐厅，也显示她 repertoire 早已不止英美民谣。",
    "key_line_original": "Manhã de carnaval",
    "key_line_zh": "狂欢节的清晨。",
    "listening_note_zh": "听前半的哼唱如何像晨光一点点亮起来，再听《Te Ador》重复句的催眠感。",
    "sources": [
      "https://en.wikipedia.org/wiki/Manh%C3%A3_de_Carnaval",
      "https://jazzprofiles.com/profile/co-luiz-bonfa/",
      "https://muzikum.eu/en/joan-baez/manha-de-carnavalte-ador-lyrics",
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert,_Part_2"
    ],
    "verse_sections": [
      {
        "label_zh": "《狂欢节清晨》开头",
        "meaning_zh": "先是一段无词哼唱，像天亮前的心跳，然后歌声进入：多么美丽的清晨，幸福的一天来到了。"
      },
      {
        "label_zh": "《狂欢节清晨》主段",
        "meaning_zh": "太阳在天上升起，光芒照亮每一种色彩；这清晨属于我们，狂欢节的清晨如此美好。"
      },
      {
        "label_zh": "《狂欢节清晨》结尾",
        "meaning_zh": "我的心在歌唱，欢乐回来了；这爱情的清晨多么幸福。随后回到哼唱。"
      },
      {
        "label_zh": "《Te Ador》",
        "meaning_zh": "我崇拜你，你的爱在我们身上留下了印记——为什么？因为我们像被纹了身一样。这几句反复咏叹，中间穿插啦啦啦的哼唱。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/us/album/battle-hymn-of-the-republic/712154726?i=712154836",
      "provider": "Apple Music",
      "version": "Joan Baez 1963 现场专辑版",
      "notes": "未找到可信的 Shazam/Musixmatch/Genius 单曲歌词页，故诚实标注为 Apple Music 本专辑页兜底，请在专辑内点开《Manhã de Carnaval / Te Ador》查看歌词。歌词为葡萄牙语；《Manhã de Carnaval》仍受版权保护，《Te Ador》为传统小曲，本站按受保护歌曲方式处理。"
    }
  },
  "joan-baez-in-concert-part-2::Long Black Veil": {
    "album": "Joan Baez in Concert, Part 2",
    "album_year": 1963,
    "title": "Long Black Veil",
    "category": "C",
    "songwriters": [
      "Marijohn Wilkin",
      "Danny Dill"
    ],
    "language": "en",
    "theme_zh": "一名男子宁愿被处死也不肯说出不在场证明，因为那晚他与最好的朋友的妻子在一起；她此后披着长黑纱夜访他的坟墓。",
    "interpretation_zh": "这首1959年的乡村叙事歌由丹尼·迪尔与玛丽约翰·威尔金创作，莱夫蒂·弗里泽尔首唱并打入乡村榜第6位。作者把一桩未破的谋杀案新闻、蒙面女子探访瓦伦蒂诺墓地的传说与福音歌的庄严感拼在一起，写出一首“瞬间民谣”——听起来像流传百年，其实是精心制作的新歌。贝兹早在1963年现场专辑中就唱过它，1970年以纳什维尔编曲重录。她的女声让这个男人的沉默更显怪异而动人：荣誉、欲望与死亡缠在一起，黑纱女子成了唯一守墓的人。本条即1963年现场版，早于1970年录音室版，只有一人一琴，沉默更裸露。",
    "key_line_original": "she walks these hills in a long black veil",
    "key_line_zh": "她披着长长的黑纱走过这些山丘。",
    "listening_note_zh": "听副歌里踏板钢吉他如何像夜风一样呜咽，与贝兹平稳的叙述形成对照。这是1970年录音室版的听法；1963年现场版没有乐队，只有一人一琴，更像深夜独白，可对照着听。",
    "sources": [
      "https://en.wikipedia.org/wiki/Long%20Black%20Veil",
      "https://americansongwriter.com/the-meaning-behind-the-song-long-black-veil-lefty-frizzell/",
      "https://balladindex.org/Ballads/DTlgblve.html"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "十年前一个寒冷的夜晚，镇公所灯下有人被杀，目击者都说逃走的凶手长得很像叙述者。他从坟墓里开口讲这个故事。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "法官给他活命的机会：只要说出不在场证明就能免死。他一言不发，因为那晚他正与最好的朋友的妻子在一起。沉默是他最后的忠诚。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "她披着长黑纱走过山丘，在夜风哀号时探访他的坟墓。没有人知道、没有人看见，只有死去的他知道。黑纱成了她无声的告白。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "绞刑架高高耸立，她站在人群中没有流泪；但深夜寒风呜咽时，她披着黑纱在他骨骸上哭泣，秘密至死未泄。秘密与他一起入土。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/us/album/battle-hymn-of-the-republic/712154726?i=712154836",
      "provider": "Apple Music",
      "version": "Joan Baez 1963 现场专辑版",
      "notes": "未找到可信的 Shazam/Musixmatch/Genius 单曲歌词页，故诚实标注为 Apple Music 本专辑页兜底，请在专辑内点开《Long Black Veil》查看歌词。本条内容复用本站《One Day at a Time》（1970）条目，仅改专辑/年份、加现场说明，并把外链换成本专辑页。"
    }
  },
  "joan-baez-in-concert-part-2::Fennario": {
    "album": "Joan Baez in Concert, Part 2",
    "album_year": 1963,
    "title": "Fennario",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "军队开进芬纳里奥，上尉爱上美丽的佩吉；她拒绝了他，他死去并留下烧城的威胁。",
    "interpretation_zh": "这首歌是苏格兰民歌《The Bonnie Lass o' Fyvie》的美国后裔，Roud编号545，又名《Peggy-O》；地名Fyvie在口传中变形为Fennario，故事也随移民渡海，染上美国内战等色彩。贝兹版与朱迪·柯林斯版相近：上尉许诺马车与荣华，佩吉始终不为所动，最后他死了，还留下“若我回来就烧掉你们的城”的狠话。1963年现场版唱得舒缓优美，威胁因此更刺耳——这既是情歌，也是占领军的歌，佩吉的拒绝是对强权的拒绝。",
    "key_line_original": "Our captain fell in love with a lady like a dove",
    "key_line_zh": "我们的上尉爱上了一位鸽子般的女子。",
    "listening_note_zh": "听每节末尾上扬的“-o”韵脚如何把地名、人名都唱成叹息；最后一节的威胁不要错过。",
    "sources": [
      "https://en.wikipedia.org/wiki/Fennario",
      "https://www.whitegum.com/songfile/PEGGYO.HTM",
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert,_Part_2"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统叙事民谣，源于苏格兰的《The Bonnie Lass o' Fyvie》（Roud 545），在美国演变为《Peggy-O》/《Fennario》一族，版本极多：有的写佩吉拒绝嫁给外国人或士兵，有的写上尉葬在路易斯安那。贝兹版情节更凝练，没有明确写出拒绝的理由，结尾是上尉的死亡与烧城威胁。本站按贝兹演唱的传统文本翻译。",
      "verse_selection_note_zh": "按贝兹版六节译出；地名与人名后的“-o”是口传中形成的韵脚，译文不强行对应。其他版本节次与措辞差异很大。",
      "source_url": "https://www.whitegum.com/songfile/PEGGYO.HTM",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "As we marched down to Fennario",
              "zh": "当我们向芬纳里奥进军，"
            },
            {
              "original": "As we marched down to Fennario",
              "zh": "当我们向芬纳里奥进军，"
            },
            {
              "original": "Our captain fell in love with a lady like a dove",
              "zh": "我们的上尉爱上了一位鸽子般的女子，"
            },
            {
              "original": "They call her by name pretty Peggy-o",
              "zh": "人们叫她美丽的佩吉。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "What will your mother think, pretty Peggy-o",
              "zh": "你母亲会怎么想，美丽的佩吉？"
            },
            {
              "original": "What will your mother think, pretty Peggy-o",
              "zh": "你母亲会怎么想，美丽的佩吉？"
            },
            {
              "original": "What will your mother think when she hears the guineas clink",
              "zh": "当她听见金币叮当响，她会怎么想，"
            },
            {
              "original": "The soldiers all marching before you-o",
              "zh": "士兵们列队从你面前走过？"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "In a carriage you will ride, pretty Peggy-o",
              "zh": "你将坐着马车出行，美丽的佩吉，"
            },
            {
              "original": "In a carriage you will ride, pretty Peggy-o",
              "zh": "你将坐着马车出行，美丽的佩吉，"
            },
            {
              "original": "In a carriage you will ride with your true love by your side",
              "zh": "你将坐着马车，真爱陪在你身旁，"
            },
            {
              "original": "As fair as any maiden in the area-o",
              "zh": "美得胜过这一带任何一位少女。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "Come skipping down the stair, pretty Peggy-o",
              "zh": "轻快地跑下楼梯吧，美丽的佩吉，"
            },
            {
              "original": "Come skipping down the stair, pretty Peggy-o",
              "zh": "轻快地跑下楼梯吧，美丽的佩吉，"
            },
            {
              "original": "Come skipping down the stair, combing back your yellow hair",
              "zh": "跑下楼梯，把你的金发向后梳，"
            },
            {
              "original": "And bid farewell to sweet William-o",
              "zh": "向亲爱的威廉道别吧。"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "Sweet William is dead, pretty Peggy-o",
              "zh": "亲爱的威廉死了，美丽的佩吉，"
            },
            {
              "original": "Sweet William is dead, pretty Peggy-o",
              "zh": "亲爱的威廉死了，美丽的佩吉，"
            },
            {
              "original": "Sweet William is dead, and he died for a maid",
              "zh": "亲爱的威廉死了，他为一位少女而死，"
            },
            {
              "original": "The fairest maid in the area-o",
              "zh": "这一带最美丽的少女。"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "If ever I return, pretty Peggy-o",
              "zh": "如果我有朝一日回来，美丽的佩吉，"
            },
            {
              "original": "If ever I return, pretty Peggy-o",
              "zh": "如果我有朝一日回来，美丽的佩吉，"
            },
            {
              "original": "If ever I return, all your cities I will burn",
              "zh": "如果我回来，我要烧掉你们所有的城，"
            },
            {
              "original": "Destroying all the ladies in the area-o",
              "zh": "毁掉这一带所有的女子。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-concert-part-2::'Nu Bello Cardillo": {
    "album": "Joan Baez in Concert, Part 2",
    "album_year": 1963,
    "title": "'Nu Bello Cardillo",
    "category": "D",
    "songwriters": [
      "Traditional"
    ],
    "language": "nap",
    "theme_zh": "养一只美丽的金翅雀，教它替自己传话给心爱的姑娘：若她睡着别吵醒她，若她在阳台别把她当玫瑰，若她另有所爱——就刺她的心。",
    "interpretation_zh": "这是一首那不勒斯语传统歌，歌名意为“一只美丽的金翅雀”。叙述者养鸟传情，叮嘱细致入微：姑娘睡着时别扇翅膀吵醒她，站在阳台时别把她误认作玫瑰、别沉醉于她的芬芳；可若她正与别人相爱，就用藏好的刀刺进她的心、把血带回来；若她在沉思，就轻轻靠近，被她抓住就跳进她怀里。温柔与嫉妒的暴力只隔一线，这正是那不勒斯情歌的浓烈。贝兹1963年现场用那不勒斯语演唱，显示她对世界民谣的胃口；本站因文本转写与改编层不确定，按受保护歌曲方式只给大意与外链。",
    "key_line_original": "Stò criscenno ’nu bello cardillo",
    "key_line_zh": "我正在养一只美丽的金翅雀。",
    "listening_note_zh": "听贝兹咬那不勒斯语辅音的弹跳感：听不懂词也能听出叮嘱的急切与嫉妒的阴影。",
    "sources": [
      "https://www.shazam.com/song/712154828/nu-bello-cardillo",
      "https://sophiefetokaki.bandcamp.com/album/abundance?t=12",
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert,_Part_2"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "我正在养一只美丽的金翅雀，要教它许多事：它要飞来飞去，替我传递口信。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "听着，我的宝贝：不远处有座房子，住着一位姑娘，你看得见——你要去找的就是她。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "若她睡着了，别把她当仙女，别扇翅膀弄出声响，千万别吵醒她；若她站在阳台上，别把她当玫瑰，别沉醉于她的芬芳，快离开那里。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "若她正与别人相爱，就用这把藏好的刀直刺她的心，把她的血带回来给我；若她在沉思，就悄悄靠近，她若伸手抓你，就立刻跳进她怀里。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整那不勒斯语歌词（Shazam，贝兹版）",
      "url": "https://www.shazam.com/song/712154828/nu-bello-cardillo",
      "provider": "Shazam",
      "version": "Joan Baez 1963 现场版（In Concert, Pt. 2）",
      "notes": "已打开核实：该页标注1963年11月1日 Vanguard 发行、属本专辑，附那不勒斯语歌词（转写有个别讹误）。本曲为传统歌，但转写/改编层不确定，本站按受保护歌曲方式处理。"
    }
  },
  "joan-baez-in-concert-part-2::With God on Our Side": {
    "album": "Joan Baez in Concert, Part 2",
    "album_year": 1963,
    "title": "With God on Our Side",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "一堂反讽的美国史课：每一次战争，人们都说上帝站在我们这边——直到核武器与犹大之问。",
    "interpretation_zh": "据贝兹说，这是她学会的第一首迪伦歌；1963年她与迪伦在蒙特雷、纽波特合唱过，现场版收进本专辑时，迪伦自己的录音室版还没发行。歌词九节，从中西部少年的爱国教育写起，逐一点名对原住民的屠杀、美西战争、内战、两次世界大战、大屠杀后的德国、冷战与核武器，最后问：犹大出卖耶稣时，上帝站在他那边吗？旋律借自多米尼克·比汉的《The Patriot Game》，引发过争议。贝兹1963年现场唱得庄严克制，反讽因此更锋利：她像唱圣歌一样唱质疑。",
    "key_line_original": "If God's on our side, he'll stop the next war",
    "key_line_zh": "如果上帝站在我们这边，他会阻止下一场战争。",
    "listening_note_zh": "听每节末尾“上帝站在……这边”的主语变化：从我们、他们到我，最后变成一个条件句。",
    "sources": [
      "https://www.bobdylan.com/songs/god-our-side/",
      "https://en.wikipedia.org/wiki/With_God_on_Our_Side_(song)",
      "https://www.allmusic.com/song/with-god-on-our-side-mt0003416855",
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert,_Part_2"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "我的名字不重要，年龄更不重要，我来自中西部，从小被教导守法，并相信我生活的土地有上帝站在它那边。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "历史书讲得真好：骑兵冲锋，原住民倒下；这个国家还年轻，上帝站在它那边。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "美西战争与内战都过去了，英雄的名字要背下来——他们手里有枪，上帝站在他们那边。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "第一次世界大战结束了，我始终没弄清为什么打；但我学会了自豪地接受，因为上帝站在你这边时，死人不必数。"
      },
      {
        "label_zh": "第五、六节",
        "meaning_zh": "二战结束，我们原谅了德国人、成了朋友；尽管他们在焚尸炉里杀了六百万人，如今上帝也站在他们那边。我一生被教导憎恨俄国人，下一场战争若来就得跟他们打，还要勇敢接受，因为上帝站在我这边。"
      },
      {
        "label_zh": "末三节",
        "meaning_zh": "如今有了化学武器，一按按钮世界就毁灭，而上帝站在你这边时你从不提问。许多个黑夜我都在想：耶稣被一吻出卖，犹大那边有上帝吗？这得你自己判断。我离开时疲惫不堪，只剩一句：如果上帝真站在我们这边，他会阻止下一场战争。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Bob Dylan 官方站）",
      "url": "https://www.bobdylan.com/songs/god-our-side/",
      "provider": "Bob Dylan 官方站",
      "version": "Bob Dylan 原版歌词页",
      "notes": "已打开核实为迪伦官方歌词页；贝兹1963年现场版歌词与原版大体相同，个别词句有出入。本曲只收在立体声版中，单声道版以《Railroad Bill》《Rambler Gambler》替代。"
    }
  },
  "joan-baez-in-concert-part-2::Three Fishers": {
    "album": "Joan Baez in Concert, Part 2",
    "album_year": 1963,
    "title": "Three Fishers",
    "category": "A",
    "songwriters": [
      "Charles Kingsley",
      "John Hullah"
    ],
    "language": "en",
    "theme_zh": "三个渔夫黄昏出海，妻子在灯塔上守望，清晨沙滩上躺着三具尸体：男人必须劳作，女人必须哭泣。",
    "interpretation_zh": "查尔斯·金斯利1851年写下这首诗，约翰·赫拉随后为它谱曲（常标注1857年），维多利亚时代极为流行。金斯利童年在德文郡海边长大，见过渔船队出海与妻子送别的仪式；他也是基督教社会主义的倡导者，诗里“挣得少、要养的人多”是劳工的真实处境。那句“男人必须劳作，女人必须哭泣”今天听来性别色彩浓重，但核心是贫困家庭被生计逼向大海的无奈。贝兹1963年现场版用赫拉的曲调，唱得像挽歌，三段黄昏、夜晚、清晨层层收紧。",
    "key_line_original": "For men must work, and women must weep",
    "key_line_zh": "因为男人必须劳作，女人必须哭泣。",
    "listening_note_zh": "听三段结尾同一句的变奏：最后一遍“越早结束，越早安睡”是最冷的一句。",
    "sources": [
      "https://en.wikipedia.org/wiki/Three_Fishers",
      "https://rpo.library.utoronto.ca/content/three-fishers",
      "https://singout.org/three-fishers/2/"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "诗作者查尔斯·金斯利（1819—1875），1851年写成；约翰·赫拉为其谱曲，流传标注为1857年。贝兹1963年现场版采用赫拉的曲调。本站按金斯利原诗三节翻译，个别词句（如 harbour bar 的 moaning）在不同刊本中有小异。",
      "verse_selection_note_zh": "原诗三节完整译出；“港湾沙洲在呻吟”指潮汐拍打港湾入口沙洲的声响，是渔民熟悉的危险信号。",
      "source_url": "https://rpo.library.utoronto.ca/content/three-fishers",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Three fishers went sailing away to the west",
              "zh": "三个渔夫扬帆向西驶去，"
            },
            {
              "original": "Away to the west as the sun went down",
              "zh": "夕阳西沉时向西驶去；"
            },
            {
              "original": "Each thought on the woman who loved him the best",
              "zh": "每人心里想着最爱他的女人，"
            },
            {
              "original": "And the children stood watching them out of the town",
              "zh": "孩子们站在镇外望着他们远去；"
            },
            {
              "original": "For men must work, and women must weep",
              "zh": "因为男人必须劳作，女人必须哭泣，"
            },
            {
              "original": "And there's little to earn, and many to keep",
              "zh": "挣得很少，要养活的人却很多，"
            },
            {
              "original": "Though the harbour bar be moaning",
              "zh": "尽管港湾的沙洲在呻吟。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "Three wives sat up in the lighthouse tower",
              "zh": "三个妻子守在灯塔上，"
            },
            {
              "original": "And they trimmed the lamps as the sun went down",
              "zh": "夕阳西沉时她们修剪灯芯；"
            },
            {
              "original": "They looked at the squall, and they looked at the shower",
              "zh": "她们望着狂风，望着骤雨，"
            },
            {
              "original": "And the night-rack came rolling up ragged and brown",
              "zh": "夜里的乌云破破烂烂、棕黄地滚滚压来。"
            },
            {
              "original": "But men must work, and women must weep",
              "zh": "但男人必须劳作，女人必须哭泣，"
            },
            {
              "original": "Though storms be sudden, and waters deep",
              "zh": "尽管风暴来得突然，海水深不可测，"
            },
            {
              "original": "And the harbour bar be moaning",
              "zh": "港湾的沙洲还在呻吟。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Three corpses lay out on the shining sands",
              "zh": "三具尸体躺在闪光的沙滩上，"
            },
            {
              "original": "In the morning gleam as the tide went down",
              "zh": "在清晨的微光里，潮水退去时；"
            },
            {
              "original": "And the women are weeping and wringing their hands",
              "zh": "女人们哭泣着，绞着双手，"
            },
            {
              "original": "For those who will never come home to the town",
              "zh": "为那些再也回不了镇上的人；"
            },
            {
              "original": "For men must work, and women must weep",
              "zh": "因为男人必须劳作，女人必须哭泣，"
            },
            {
              "original": "And the sooner it's over, the sooner to sleep",
              "zh": "越早结束，就越早安睡；"
            },
            {
              "original": "And good-bye to the bar and its moaning",
              "zh": "再见了，沙洲和它的呻吟。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-concert-part-2::Hush Little Baby": {
    "album": "Joan Baez in Concert, Part 2",
    "album_year": 1963,
    "title": "Hush Little Baby",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "摇篮曲式的连环承诺：知更鸟不唱就买钻戒，钻戒变黄铜就买镜子……最后只剩一句：你仍是镇上最可爱的宝宝。",
    "interpretation_zh": "这首美国南方传统摇篮曲作者与年代不详，Roud编号470；塞西尔·夏普1918年在阿巴拉契亚采集到早期版本，后来流行的文本与肯塔基的里奇家族版本关系密切，贝兹的唱法也受这一脉影响。结构是连环押韵的“备用计划”：每件礼物都会出毛病，于是再许诺下一件，直到马车也翻了，只剩无条件的爱。贝兹1963年现场版只有一分多钟，放在《Three Fishers》的死亡与《Battle Hymn》的宏大之间，像喘一口气，也像对整个世界的安抚。",
    "key_line_original": "You'll still be the sweetest baby in town",
    "key_line_zh": "你仍将是镇上最可爱的宝宝。",
    "listening_note_zh": "听她唱得有多轻：这首歌在专辑里是暴风雨之间的摇篮，不要跳过。",
    "sources": [
      "https://en.wikipedia.org/wiki/Hush_Little_Baby",
      "https://serinette.app/lullabies/hush-little-baby/",
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert,_Part_2"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统摇篮曲，源于美国南方，Roud 470。1918年夏普在弗吉尼亚与北卡罗来纳采集到早期版本，礼物清单与称呼（Mama/Papa/Daddy）各本不一，结构允许即兴续编。本站按贝兹所唱的通行文本翻译。",
      "verse_selection_note_zh": "通行文本八组对句合并为四节排版；不同版本礼物顺序与个别词句有异文。",
      "source_url": "https://en.wikipedia.org/wiki/Hush_Little_Baby",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Hush, little baby, don't say a word",
              "zh": "嘘，小宝宝，别出声，"
            },
            {
              "original": "Mama's gonna buy you a mockingbird",
              "zh": "妈妈要给你买一只知更鸟。"
            },
            {
              "original": "If that mockingbird don't sing",
              "zh": "如果那只知更鸟不唱歌，"
            },
            {
              "original": "Mama's gonna buy you a diamond ring",
              "zh": "妈妈要给你买一枚钻戒。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "If that diamond ring turns brass",
              "zh": "如果那枚钻戒变成了黄铜，"
            },
            {
              "original": "Mama's gonna buy you a looking glass",
              "zh": "妈妈要给你买一面镜子。"
            },
            {
              "original": "If that looking glass gets broke",
              "zh": "如果那面镜子打碎了，"
            },
            {
              "original": "Mama's gonna buy you a billy-goat",
              "zh": "妈妈要给你买一只公山羊。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "If that billy-goat don't pull",
              "zh": "如果那只公山羊不肯拉车，"
            },
            {
              "original": "Mama's gonna buy you a cart and bull",
              "zh": "妈妈要给你买一辆牛车。"
            },
            {
              "original": "If that cart and bull turn over",
              "zh": "如果那辆牛车翻了，"
            },
            {
              "original": "Mama's gonna buy you a dog named Rover",
              "zh": "妈妈要给你买一只叫罗弗的狗。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "If that dog named Rover don't bark",
              "zh": "如果那只叫罗弗的狗不叫，"
            },
            {
              "original": "Mama's gonna buy you a horse and cart",
              "zh": "妈妈要给你买一辆马车。"
            },
            {
              "original": "If that horse and cart fall down",
              "zh": "如果那辆马车也翻了，"
            },
            {
              "original": "You'll still be the sweetest baby in town",
              "zh": "你仍将是镇上最可爱的宝宝。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-concert-part-2::Battle Hymn of the Republic": {
    "album": "Joan Baez in Concert, Part 2",
    "album_year": 1963,
    "title": "Battle Hymn of the Republic",
    "category": "A",
    "songwriters": [
      "Julia Ward Howe",
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "内战圣歌：上帝的真理正在行进——把联邦的事业写成末日审判，也写成基督式的自我献祭。",
    "interpretation_zh": "朱莉娅·沃德·豪1861年11月在华盛顿听士兵唱《John Brown's Body》后，连夜为同一曲调写下新词，1862年2月发表于《大西洋月刊》。曲调源于更早的营地布道歌《Say, Brothers, Will You Meet Us》，威廉·斯特菲的作者主张证据不足。歌词引用《以赛亚书》与《启示录》，把战争写成上帝的审判；末节“为使人自由而死”后来常被改成“活”，原意更峻烈。贝兹以它收尾，与《We Shall Overcome》呼应：百年前的废奴圣歌，唱给争取民权的人们听。",
    "key_line_original": "His truth is marching on",
    "key_line_zh": "他的真理正在行进。",
    "listening_note_zh": "听副歌“荣耀，荣耀，哈利路亚”在独唱里如何仍像千人合唱；注意末节是“死”还是“活”。",
    "sources": [
      "https://www.hymnologyarchive.com/battle-hymn",
      "https://en.wikisource.org/wiki/Battle_Hymn_of_the_Republic_(1863_lyric_sheet)",
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert,_Part_2"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "词作者朱莉娅·沃德·豪（1819—1910），1861年11月写成，1862年2月首刊；曲调为传统营地布道歌调，经《John Brown's Body》流传。豪的手稿原有六节，首刊五节，未刊的第六节后来被收入许多歌本。贝兹版节次取舍以录音为准，本站按1863年歌片的五节文本翻译，副歌每节后重复，只完整排版一次。",
      "verse_selection_note_zh": "按1863年歌片五节译出，副歌只排一次并注明每节后重复；末节保留原词 die（死），现代歌本常改作 live（活）。",
      "source_url": "https://en.wikisource.org/wiki/Battle_Hymn_of_the_Republic_(1863_lyric_sheet)",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Mine eyes have seen the glory of the coming of the Lord",
              "zh": "我的眼睛看见了主降临的荣耀，"
            },
            {
              "original": "He is trampling out the vintage where the grapes of wrath are stored",
              "zh": "他正在踩踏贮存愤怒葡萄的酒榨；"
            },
            {
              "original": "He hath loosed the fateful lightning of His terrible swift sword",
              "zh": "他释放了那可畏而迅疾之剑的致命闪电，"
            },
            {
              "original": "His truth is marching on",
              "zh": "他的真理正在行进。"
            }
          ]
        },
        {
          "heading_zh": "副歌（每节后重复）",
          "lines": [
            {
              "original": "Glory, glory, hallelujah",
              "zh": "荣耀，荣耀，哈利路亚！"
            },
            {
              "original": "Glory, glory, hallelujah",
              "zh": "荣耀，荣耀，哈利路亚！"
            },
            {
              "original": "Glory, glory, hallelujah",
              "zh": "荣耀，荣耀，哈利路亚！"
            },
            {
              "original": "His truth is marching on",
              "zh": "他的真理正在行进。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "I have seen Him in the watch-fires of a hundred circling camps",
              "zh": "我在百座营地的守夜篝火中看见了他，"
            },
            {
              "original": "They have builded Him an altar in the evening dews and damps",
              "zh": "他们在傍晚的露水与潮气中为他筑起祭坛；"
            },
            {
              "original": "I have read His righteous sentence by the dim and flaring lamps",
              "zh": "我在昏暗摇曳的灯光下读到了他公义的判决，"
            },
            {
              "original": "His day is marching on",
              "zh": "他的日子正在行进。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "I have read a fiery gospel writ in burnished rows of steel",
              "zh": "我读到一部火焰的福音，写在锃亮的钢铁行列上："
            },
            {
              "original": "As ye deal with my contemners, so with you my grace shall deal",
              "zh": "“你们怎样对待藐视我的人，我的恩典就怎样对待你们；"
            },
            {
              "original": "Let the Hero, born of woman, crush the serpent with his heel",
              "zh": "让那位由女人所生的英雄，用脚跟碾碎蛇，"
            },
            {
              "original": "Since God is marching on",
              "zh": "因为上帝正在行进。”"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "He has sounded forth the trumpet that shall never call retreat",
              "zh": "他吹响了永不退却的号角，"
            },
            {
              "original": "He is sifting out the hearts of men before His judgement seat",
              "zh": "他在审判座前筛分人心；"
            },
            {
              "original": "Oh, be swift, my soul, to answer Him! be jubilant, my feet",
              "zh": "啊，我的灵魂，快回应他！我的双脚，要欢跃，"
            },
            {
              "original": "Our God is marching on",
              "zh": "我们的上帝正在行进。"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "In the beauty of the lilies Christ was born across the sea",
              "zh": "基督在海那边的百合花之美中诞生，"
            },
            {
              "original": "With a glory in His bosom that transfigures you and me",
              "zh": "他胸怀的荣耀使你我改变了模样；"
            },
            {
              "original": "As he died to make men holy, let us die to make men free",
              "zh": "正如他为使人圣洁而死，让我们为使人自由而死，"
            },
            {
              "original": "While God is marching on",
              "zh": "当上帝正在行进。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-san-francisco::Island in the Sun": {
    "album": "Joan Baez in San Francisco",
    "album_year": 1964,
    "title": "Island in the Sun",
    "category": "C",
    "songwriters": [
      "Harry Belafonte",
      "Irving Burgie"
    ],
    "language": "en",
    "theme_zh": "歌者把加勒比海岛视为父辈传下的家园，在劳动、汗水与嘉年华鼓声中歌颂它的森林、水与闪亮沙滩。",
    "interpretation_zh": "这是哈里·贝拉方特与欧文·伯吉为1957年同名电影写的卡利普索歌，贝拉方特的版本当时正流行。1958年6月，十七岁的琼·贝兹在旧金山Coast Recorders录小样时把它放在开篇，等于向唱片公司展示自己能唱当红的加勒比民谣；这里没有现场观众，只有一把吉他和一个高中刚毕业的少女。她唱的岛并非自己的故乡，却唱出了归属感：岛由父亲之手传下，劳作的人民、砍甘蔗的女人、撒网的男人与嘉年华共同构成家园。明亮旋律下藏着殖民地劳动的汗水，这正是她日后选歌眼光的雏形。",
    "key_line_original": "Her shores will always be home to me",
    "key_line_zh": "她的海岸永远是我的家。",
    "listening_note_zh": "听她把副歌唱得像圣歌而非舞曲，与贝拉方特的乐队版对照，少女的独唱更显庄重。",
    "sources": [
      "https://en.wikipedia.org/wiki/Island_in_the_Sun_(Harry_Belafonte_song)",
      "https://www.shazam.com/song/175539660/island-in-the-sun",
      "http://en.wikipedia.org/wiki/Joan_Baez_in_San_Francisco"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "歌者说这是他阳光下的岛，他的人民自古在此劳作；无论航行到多少海域，岛的海岸永远是家。出发与归属从一开始就绑在一起。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "他称这座岛由父亲之手传给他，因此要用一生歌颂它的森林、水与闪亮的沙滩。赞美不是观光客的惊叹，而是继承者的誓言。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "清晨他把沉重的担子举向天空，烈日使汗水渗入脚下土地。岛屿之美与体力劳动的辛苦在同一画面里，阳光既是恩赐也是炙烤。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他看见女人跪着为家人砍甘蔗，男人站在水边向汹涌潮汐撒网。家园由具体的劳动者组成，而非空洞的风景。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "他祈愿自己永远能在鼓声中醒来，永不错过嘉年华与富有哲理的卡利普索歌。节庆与音乐是这座岛抵抗劳苦的方式。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Harry Belafonte 版）",
      "url": "https://www.shazam.com/song/175539660/island-in-the-sun",
      "provider": "Shazam",
      "version": "Harry Belafonte 原唱版",
      "notes": "未找到可信的 Joan Baez 版单曲歌词页，故链接原唱版；贝兹小样版节次可能有删减，以录音为准。"
    }
  },
  "joan-baez-in-san-francisco::Water Boy": {
    "album": "Joan Baez in San Francisco",
    "album_year": 1964,
    "title": "Water Boy",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "被迫砸石的劳工呼唤送水的男孩，夸耀自己的锤子，也咒骂把他口袋掏空的方块杰克。",
    "interpretation_zh": "《Water Boy》源于美国黑人劳工的呼水歌，1922年艾弗里·罗宾逊为罗兰·海耶斯改编的乐谱称它为“黑人囚犯歌”：佐治亚白热的路边，囚犯跨坐在石堆上砸石修路，小男孩负责送水。1958年小样里，十七岁的贝兹独自在录音室唱这首歌，没有观众应和，她用拖长的呼唤模拟工地上的喊声。歌里既有口渴与威胁，也有劳工的自豪——这座山上没有锤子能像我的一样响；方块杰克一段则把赌博输钱的懊恼唱进劳动节奏。少女的声音与歌曲的苦役背景形成强烈反差，也预示她一生对受压迫者歌曲的亲近。",
    "key_line_original": "Water boy, where are you hidin'?",
    "key_line_zh": "送水的男孩，你躲到哪里去了？",
    "listening_note_zh": "留意她呼唤“Water boy”时的长音与停顿，像在空荡的录音室里向远处喊话。",
    "sources": [
      "https://en.wikipedia.org/wiki/Waterboy_(song)",
      "https://www.antiwarsongs.org/canzone.php?lang=en&id=64398",
      "http://ia803107.us.archive.org/3/items/waterboy0000unse/waterboy0000unse.pdf",
      "http://en.wikipedia.org/wiki/Joan_Baez_in_San_Francisco"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "美国黑人传统劳工歌，核心是棉田与工地上呼唤送水男孩的喊声；1922年艾弗里·罗宾逊改编的版本由罗兰·海耶斯唱红，乐谱说明称其为囚犯砸石修路时唱的歌。现代编曲另有权利，此处只译传统文本。",
      "verse_selection_note_zh": "以下按传统文本中与贝兹演唱对应的段落翻译（呼水、锤子、砸石、方块杰克）；其他版本节次与措辞不一，如“告诉你爸爸/妈妈”的说法有异，不声称与录音逐字完全一致。",
      "source_url": "https://www.antiwarsongs.org/canzone.php?lang=en&id=64398",
      "sections": [
        {
          "heading_zh": "呼唤",
          "lines": [
            {
              "original": "Water boy, where are you hidin'?",
              "zh": "送水的男孩，你躲到哪里去了？"
            },
            {
              "original": "If you don't come right here",
              "zh": "你若不马上过来，"
            },
            {
              "original": "Goin' tell your paw on you",
              "zh": "我就去告诉你爸爸。"
            }
          ]
        },
        {
          "heading_zh": "锤子",
          "lines": [
            {
              "original": "There ain't no hammer on this mountain",
              "zh": "这座山上没有一把锤子，"
            },
            {
              "original": "That can ring like mine, boy",
              "zh": "能像我的锤子这样响，孩子，"
            },
            {
              "original": "That ring like mine",
              "zh": "像我的锤子这样响。"
            }
          ]
        },
        {
          "heading_zh": "砸石",
          "lines": [
            {
              "original": "I'm gonna whop this rock, boy",
              "zh": "我要把这块石头砸开，孩子，"
            },
            {
              "original": "From here to Macon",
              "zh": "从这里一直砸到梅肯，"
            },
            {
              "original": "All the way to the jail, boy",
              "zh": "一直砸到监狱那边，孩子，"
            },
            {
              "original": "All the way to the jail",
              "zh": "一直砸到监狱那边。"
            }
          ]
        },
        {
          "heading_zh": "方块杰克",
          "lines": [
            {
              "original": "Little Jack of Diamonds",
              "zh": "小小的方块杰克，"
            },
            {
              "original": "I know you of old, boy",
              "zh": "我早就认得你了，孩子，"
            },
            {
              "original": "You done robbed my pockets",
              "zh": "你掏空了我的口袋，"
            },
            {
              "original": "Of silver and gold",
              "zh": "抢走了银子和金子。"
            }
          ]
        },
        {
          "heading_zh": "再呼唤",
          "lines": [
            {
              "original": "Water boy, where are you hidin'?",
              "zh": "送水的男孩，你躲到哪里去了？"
            },
            {
              "original": "If you don't come right here",
              "zh": "你若不马上过来，"
            },
            {
              "original": "Goin' tell your paw on you",
              "zh": "我就去告诉你爸爸。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-san-francisco::Annie Had a Baby": {
    "album": "Joan Baez in San Francisco",
    "album_year": 1964,
    "title": "Annie Had a Baby",
    "category": "C",
    "songwriters": [
      "Henry Glover",
      "Lois Mann"
    ],
    "language": "en",
    "theme_zh": "安妮生了孩子后无法再“工作”，男人抱怨她的时间全给了宝宝，不再属于自己。",
    "interpretation_zh": "这是1954年午夜人乐队（主唱汉克·巴拉德）的节奏布鲁斯热门歌，是《Work with Me, Annie》的续集；“工作”在原歌里是性暗示，因此这首歌讲的是男人发现安妮当了母亲、注意力全转到孩子身上。署名亨利·格洛弗与洛伊丝·曼，后者是唱片公司老板西德尼·内森的化名。1958年小样中，十七岁的贝兹在录音室里独自唱这首曾被电台禁播的“危险歌曲”，没有观众起哄，她唱得又快又俏皮，像在向唱片公司证明自己不只会唱民谣。少女唱男人的抱怨，别有一层反讽：被抱怨的安妮，其实在承担全部育儿劳动。",
    "key_line_original": "Annie had a baby, can't work no more",
    "key_line_zh": "安妮生了个孩子，再也不能“工作”了。",
    "listening_note_zh": "这首小样很短，听她如何用吉他律动模仿节奏布鲁斯的摇摆，与原唱的和声组对照。",
    "sources": [
      "https://en.wikipedia.org/wiki/Annie_Had_a_Baby",
      "https://www.deaddisc.com/songs/Annie_Had_A_Baby.htm",
      "https://sonichits.com/video/Hank_Ballard__The_Midnighters/Annie_Had_a_Baby",
      "http://en.wikipedia.org/wiki/Joan_Baez_in_San_Francisco"
    ],
    "verse_sections": [
      {
        "label_zh": "副歌",
        "meaning_zh": "男人反复说安妮生了孩子、再也不能“工作”了；每当她想开始“工作”，就得停下来抱着宝宝在地板上走来走去哄他。“工作”一词承接前作的性暗示，笑点与无奈都在这里。"
      },
      {
        "label_zh": "列举",
        "meaning_zh": "他逐项数落：她陪宝宝走路、跟宝宝说话、唱歌给宝宝听、依偎着宝宝，全都“而不是陪我”。育儿的日常被唱成一份失去宠爱的清单，男人的自怜显而易见。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "他说如今他明白了，安妮早就心里有数：这就是“事情顺遂起来”之后的下场。调侃中带着认命，副歌随即再起，把抱怨变成可合唱的玩笑。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（SonicHits，Hank Ballard & The Midnighters 版）",
      "url": "https://sonichits.com/video/Hank_Ballard__The_Midnighters/Annie_Had_a_Baby",
      "provider": "SonicHits",
      "version": "Hank Ballard & The Midnighters 原唱版",
      "notes": "页面标注歌词由 LyricFind 授权提供；未找到可信的 Joan Baez 版单曲歌词页，贝兹小样版较短，以录音为准。"
    }
  },
  "joan-baez-in-san-francisco::Oh Freedom": {
    "album": "Joan Baez in San Francisco",
    "album_year": 1964,
    "title": "Oh Freedom",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "歌者宣告宁愿葬身坟墓、回到主身边得自由，也不愿做奴隶，并逐段告别哀叹与哭泣。",
    "interpretation_zh": "《Oh Freedom》由黑人灵歌《Before I'd Be a Slave》改编而来，内战后成为自由之歌，1906年亚特兰大种族屠杀的抗议中已被使用，后来成为民权运动的象征；奥黛塔与贝兹都与它紧密相连，贝兹1963年在华盛顿大游行上唱过它。值得注意的是，1958年小样里十七岁的她已在录音室独自唱这首歌——没有观众、没有游行队伍，只有少女与吉他。那时她还不是公众人物，却已把“宁死不做奴隶”的誓言唱得斩钉截铁。五年后这首歌随她站上林肯纪念堂的台阶，回头看这盘小样，像一份提前写好的宣言。",
    "key_line_original": "Before I'd be a slave, I'd be buried in my grave",
    "key_line_zh": "我宁愿葬身坟墓，也不愿做奴隶。",
    "listening_note_zh": "听她每段末尾“and be free”的落点，克制而坚定，与1963年大游行版本对照更见成长。",
    "sources": [
      "https://en.wikipedia.org/wiki/Oh_Freedom",
      "https://www.deepriver.site/spirituals/oh-freedom",
      "https://exhibits.temple.edu/s/william-still/page/african-americans-and-the-amer",
      "http://en.wikipedia.org/wiki/Joan_Baez_in_San_Francisco"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "非裔美国人自由歌曲，源于灵歌《Before I'd Be a Slave》；内战后成形，20世纪成为民权运动的重要歌曲。歌词在口传中不断增删段落，现代编曲另有权利，此处只译传统文本。",
      "verse_selection_note_zh": "以下按传统文本的常见段落翻译（自由、哀叹、哭泣、歌唱、欢呼）；不同版本段落顺序与增删不一，贝兹各时期演唱亦有差异，不声称与1958年录音逐节完全一致。",
      "source_url": "https://www.deepriver.site/spirituals/oh-freedom",
      "sections": [
        {
          "heading_zh": "自由",
          "lines": [
            {
              "original": "Oh, freedom! Oh, freedom!",
              "zh": "啊，自由！啊，自由！"
            },
            {
              "original": "Oh, freedom over me!",
              "zh": "啊，自由临到我身上！"
            },
            {
              "original": "And before I'd be a slave,",
              "zh": "我宁愿——"
            },
            {
              "original": "I'll be buried in my grave,",
              "zh": "葬身坟墓，"
            },
            {
              "original": "And go home to my Lord and be free.",
              "zh": "回到我主身边，得享自由，也不做奴隶。"
            }
          ]
        },
        {
          "heading_zh": "不再哀叹",
          "lines": [
            {
              "original": "No more moaning, no more moaning,",
              "zh": "不再哀叹，不再哀叹，"
            },
            {
              "original": "No more moaning over me!",
              "zh": "哀叹不再临到我身上！"
            },
            {
              "original": "And before I'd be a slave,",
              "zh": "我宁愿——"
            },
            {
              "original": "I'll be buried in my grave,",
              "zh": "葬身坟墓，"
            },
            {
              "original": "And go home to my Lord and be free.",
              "zh": "回到我主身边，得享自由，也不做奴隶。"
            }
          ]
        },
        {
          "heading_zh": "不再哭泣",
          "lines": [
            {
              "original": "No more weeping, no more weeping,",
              "zh": "不再哭泣，不再哭泣，"
            },
            {
              "original": "No more weeping over me!",
              "zh": "哭泣不再临到我身上！"
            },
            {
              "original": "And before I'd be a slave,",
              "zh": "我宁愿——"
            },
            {
              "original": "I'll be buried in my grave,",
              "zh": "葬身坟墓，"
            },
            {
              "original": "And go home to my Lord and be free.",
              "zh": "回到我主身边，得享自由，也不做奴隶。"
            }
          ]
        },
        {
          "heading_zh": "将有歌唱",
          "lines": [
            {
              "original": "There'll be singing, there'll be singing,",
              "zh": "将有歌唱，将有歌唱，"
            },
            {
              "original": "There'll be singing over me!",
              "zh": "歌唱将临到我身上！"
            },
            {
              "original": "And before I'd be a slave,",
              "zh": "我宁愿——"
            },
            {
              "original": "I'll be buried in my grave,",
              "zh": "葬身坟墓，"
            },
            {
              "original": "And go home to my Lord and be free.",
              "zh": "回到我主身边，得享自由，也不做奴隶。"
            }
          ]
        },
        {
          "heading_zh": "将有欢呼",
          "lines": [
            {
              "original": "There'll be shouting, there'll be shouting,",
              "zh": "将有欢呼，将有欢呼，"
            },
            {
              "original": "There'll be shouting over me!",
              "zh": "欢呼将临到我身上！"
            },
            {
              "original": "And before I'd be a slave,",
              "zh": "我宁愿——"
            },
            {
              "original": "I'll be buried in my grave,",
              "zh": "葬身坟墓，"
            },
            {
              "original": "And go home to my Lord and be free.",
              "zh": "回到我主身边，得享自由，也不做奴隶。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-san-francisco::Man Smart, Woman Smarter": {
    "album": "Joan Baez in San Francisco",
    "album_year": 1964,
    "title": "Man Smart, Woman Smarter",
    "category": "D",
    "songwriters": [
      "Norman Span",
      "D. L. Miller",
      "F. Kuhn",
      "Charles Harris"
    ],
    "language": "en",
    "theme_zh": "一首卡利普索式的性别擂台歌：把男人女人放在一起比，结论是女人样样更聪明。",
    "interpretation_zh": "这首卡利普索歌的作者署名历来混乱，常见说法包括诺曼·斯潘（艺名King Radio）、D. L. Miller、F. Kuhn与查尔斯·哈里斯，贝拉方特1956年的版本使它广为人知。1958年小样里，十七岁的贝兹在录音室独自弹唱，没有卡利普索乐队的狂欢，也没有现场观众的笑声，她把笑话唱得一本正经，反而更显锋利。歌词的“证据”多是市井段子：女人把男人当木偶、哭泣的小男孩引得大男人也哭。她日后在《布偶秀》里还与林地动物们戏仿过这首歌，可见它陪了她很久。署名不确定，故本站按D类处理，只给大意与外链。",
    "key_line_original": "The women are smarter, that's right",
    "key_line_zh": "女人更聪明，没错。",
    "listening_note_zh": "听她副歌里“that's right”的笃定语气，像少女在录音室里对着不存在的对手下结论。",
    "sources": [
      "https://en.wikipedia.org/wiki/Man_Smart_(Woman_Smarter)",
      "https://www.shazam.com/es-es/song/267252670/man-smart-woman-smarter",
      "https://relix.com/features/detail/in-honor-of-international-womens-day-enjoy-five-versions-of-man-smart-woman-smarter",
      "http://en.wikipedia.org/wiki/Joan_Baez_in_San_Francisco"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "歌者提议把男人和女人放在一起，看谁更聪明；有人说男人，他偏说不——女人把男人耍得像木偶戏。擂台一开场，结论已经写好。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "他撇清说这不是他说的，是人们都这么说：人们以为男人在把女人带坏，他却认为如今的女人样样比男人聪明。“没错，女人更聪明”反复落锤。"
      },
      {
        "label_zh": "小男孩一段",
        "meaning_zh": "一个小男孩坐在角落哭，大男人过来问原因，听完之后自己也坐下哭了起来。段子没有明说男孩哭什么，笑点全在男人的脆弱被当场传染。"
      },
      {
        "label_zh": "自古以来",
        "meaning_zh": "他说自从世界开始，女人就一直在模仿男人的方式；他劝听者干脆放弃理解。其他版本还会举参孙与大利拉等例子，节次各异，贝兹版以录音为准。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Harry Belafonte 版）",
      "url": "https://www.shazam.com/es-es/song/267252670/man-smart-woman-smarter",
      "provider": "Shazam",
      "version": "Harry Belafonte 版",
      "notes": "未找到可信的 Joan Baez 版单曲歌词页，故链接贝拉方特版；各版本段落增删不一（如参孙一段），与贝兹小样版可能不同。"
    }
  },
  "joan-baez-in-san-francisco::Scarlet Ribbons": {
    "album": "Joan Baez in San Francisco",
    "album_year": 1964,
    "title": "Scarlet Ribbons",
    "category": "C",
    "songwriters": [
      "Evelyn Danzig",
      "Jack Segal"
    ],
    "language": "en",
    "theme_zh": "父母夜里听见女儿祈祷想要猩红发带，商店却全关了；清晨醒来，发带奇迹般出现在床边。",
    "interpretation_zh": "伊夫琳·丹齐格先写了旋律，1949年在她家中聚会时，杰克·西格尔据说用十五分钟填好了词；乔·斯塔福德同年首录，贝拉方特1956年的版本使它成为经典。1958年小样里，十七岁的贝兹在录音室独自唱这首“父母视角”的歌：她还不是母亲，却要唱一个为孩子心焦整夜的大人。没有观众，只有吉他与她清亮的高音，奇迹因此显得格外安静。歌中不解释发带从何而来——是祈祷应验、是父母的爱、还是孩子的梦，留给听者。这份克制正是它像民间故事的原因，也适合少女嗓音的纯净。",
    "key_line_original": "Scarlet ribbons for her hair",
    "key_line_zh": "为她头发准备的猩红发带。",
    "listening_note_zh": "听她唱到清晨发现发带时的轻声，像怕惊醒孩子，与前段的焦急形成对照。",
    "sources": [
      "https://en.wikipedia.org/wiki/Scarlet_Ribbons_(For_Her_Hair)",
      "https://www.chimesfreedom.com/2024/10/21/what-is-the-meaning-of-the-song-scarlet-ribbons-for-her-hair/",
      "https://www.shazam.com/en-gb/song/1515524695/scarlet-ribbons",
      "http://en.wikipedia.org/wiki/Joan_Baez_in_San_Francisco"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "歌者探头进女儿房间道晚安，听见孩子在祈祷：求赐她一些猩红发带，系在头发上。愿望小而具体，孩子的虔诚毫无保留。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "镇上所有商店都已关门上锁，街道黑暗空荡，找不到一条猩红发带。父母的无力感来自最日常的障碍：太晚了，买不到。"
      },
      {
        "label_zh": "过渡",
        "meaning_zh": "整夜他心痛难眠，直到黎明将至。短短两行把一夜的辗转压缩成等待，奇迹在最疲惫的时刻临近。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "他再探头，看见床边缤纷地躺着可爱的猩红发带。他说哪怕活到一百岁，也永远不会知道它们从何而来。故事拒绝解释，惊奇本身就是答案。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，The Brothers Four 版）",
      "url": "https://www.shazam.com/en-gb/song/1515524695/scarlet-ribbons",
      "provider": "Shazam",
      "version": "The Brothers Four 版",
      "notes": "未找到可信的 Joan Baez 版单曲歌词页，故链接四兄弟合唱团版；个别措辞（如“一百岁/两百岁”）各版本有异。"
    }
  },
  "joan-baez-in-san-francisco::Dark as a Dungeon": {
    "album": "Joan Baez in San Francisco",
    "album_year": 1964,
    "title": "Dark as a Dungeon",
    "category": "C",
    "songwriters": [
      "Merle Travis"
    ],
    "language": "en",
    "theme_zh": "歌者警告年轻人不要到阴暗矿井里寻富：矿井会渗入灵魂，让血液黑如煤炭，危险加倍、欢愉稀少。",
    "interpretation_zh": "梅尔·特拉维斯1946年写下这首矿工哀歌，他父亲与兄弟都是肯塔基的煤矿工人；歌曲后来成为矿工争取改善待遇的集结歌，约翰尼·卡什1968年在福尔松监狱的演唱使它家喻户晓。1958年小样里，十七岁的贝兹在录音室独自弹唱，没有观众，她唱的警告因此像对同龄人说话：别去矿井。少女与矿工的世界相距甚远，她却唱出了歌中的成瘾逻辑——矿井像毒品与酒一样让人上瘾，死后身体化作煤炭，还要怜悯挖自己骨头的矿工。这种跨越经验的共情，是她早期演唱最动人的地方。",
    "key_line_original": "It's dark as a dungeon way down in the mine",
    "key_line_zh": "矿井深处，黑得像地牢。",
    "listening_note_zh": "听她把副歌唱得平静如警告牌，与卡什监狱现场的喧闹版对照，别有一番寒意。",
    "sources": [
      "https://en.wikipedia.org/wiki/Dark_as_a_Dungeon",
      "https://www.shazam.com/song/404359542/dark-as-a-dungeon",
      "https://www.jonimitchell.com/music/song.cfm?id=637",
      "http://en.wikipedia.org/wiki/Joan_Baez_in_San_Francisco"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "歌者召唤年轻小伙子们，劝他们不要到阴暗凄凉的矿井里寻找财富；矿井会变成习惯、渗入灵魂，直到血液黑得像煤炭。警告从身体写起。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "井下黑如地牢、潮如露水，危险加倍而欢愉稀少，那里不下雨、太阳也不照耀。副歌把矿井写成一个与地面世界隔绝的地下王国。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他见过许多人终生劳作，如瘾君子离不开毒品、酒鬼离不开酒，男人会对矿井的诱惑上瘾。贫困与成瘾互相锁死，是这首歌最沉痛的洞察。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "他祈愿自己死后岁月流转，身体变黑化作煤炭；那时他从天家门口望下来，怜悯正在挖掘他骨头的矿工。死亡没有终结循环，只换了观看的位置。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Johnny Cash 版）",
      "url": "https://www.shazam.com/song/404359542/dark-as-a-dungeon",
      "provider": "Shazam",
      "version": "Johnny Cash 版",
      "notes": "未找到可信的 Joan Baez 版单曲歌词页，故链接卡什版；该页文本有删节与转写小误，节次与贝兹小样版可能不同。"
    }
  },
  "joan-baez-in-san-francisco::Told My Captain": {
    "album": "Joan Baez in San Francisco",
    "album_year": 1964,
    "title": "Told My Captain",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "劳工向“船长”诉说手脚冰冷、已过下工时间，换来的只有咒骂；工友被枪杀后，秃鹫在天空盘旋，预示船长的死期。",
    "interpretation_zh": "这首歌常被归入传统歌曲，实为美国黑人劳工歌：1911年《美国民俗学杂志》刊载的“Grade Song”已有“告诉船长我的手冷了”的段落，1939年劳伦斯·格勒特的链锁囚犯抗议歌集也收了《Told My Captain》。“船长”不是船上的，而是工地与囚犯营的监工。1958年小样里，十七岁的贝兹在录音室独自唱这首满是咒骂与枪杀的歌，没有观众，她保留了粗话与怒气。少女的声音唱出劳工的控诉，反差本身就是抗议：这些话本不该由任何人说出口，却必须被听见。",
    "key_line_original": "Look at your watch, it's past quittin' time",
    "key_line_zh": "看看你的表，已经过了下工时间。",
    "listening_note_zh": "留意她唱咒骂句时的咬字，不回避粗话，与随后工友之死的段落连成一条怒气的弧线。",
    "sources": [
      "https://sonichits.com/video/Joan_Baez/Told_My_Captain",
      "https://archive.org/stream/jstor-534593/534593_djvu.txt",
      "https://sites.google.com/site/johnhenrytherebelversions/a-look-at-resistance-rebellion-and-protest-in-the-ballad-and-legend-of-john-henry-part-4",
      "http://en.wikipedia.org/wiki/Joan_Baez_in_San_Francisco"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "美国黑人劳工抗议歌，核心段落见于1911年刊载的“Grade Song”，1939年格勒特的链锁囚犯歌集以《Told My Captain》之名收录；“船长”指监工。现代编曲另有权利，此处只译传统文本。",
      "verse_selection_note_zh": "以下按与贝兹演唱对应的传统段落翻译；口传版本段落增删、措辞与粗话程度不一，不声称与录音逐字完全一致。译文保留原歌的咒骂语气。",
      "source_url": "https://sonichits.com/video/Joan_Baez/Told_My_Captain",
      "sections": [
        {
          "heading_zh": "手脚冰冷",
          "lines": [
            {
              "original": "Told my captain my hands were cold",
              "zh": "我告诉船长，我的手冻僵了，"
            },
            {
              "original": "God damn your hands, boy, let the wheelin' roll!",
              "zh": "“去你的手，小子，让轮子继续转！”"
            },
            {
              "original": "Told my captain my feet were cold",
              "zh": "我告诉船长，我的脚冻僵了，"
            },
            {
              "original": "God damn your feet, boy, let the wheelin' roll!",
              "zh": "“去你的脚，小子，让轮子继续转！”"
            }
          ]
        },
        {
          "heading_zh": "过了下工时间",
          "lines": [
            {
              "original": "Captain, captain, you must be blind",
              "zh": "船长，船长，你一定是瞎了，"
            },
            {
              "original": "Look at your watch, it's past quittin' time",
              "zh": "看看你的表，已经过了下工时间。"
            },
            {
              "original": "Captain, captain, how can it be?",
              "zh": "船长，船长，这怎么行？"
            },
            {
              "original": "Whistle done blow, you still workin' me?",
              "zh": "哨子都吹过了，你还让我干活？"
            }
          ]
        },
        {
          "heading_zh": "讨要工时",
          "lines": [
            {
              "original": "Asked my captain to give me my time",
              "zh": "我请船长把我的工时结给我，"
            },
            {
              "original": "Damned old captain wouldn't pay me no mind",
              "zh": "该死的老船长理都不理。"
            },
            {
              "original": "If I'd-a had my weight in lime",
              "zh": "要是我有一身重量的石灰，"
            },
            {
              "original": "Would've whupped that captain till he went stone blind",
              "zh": "我非把那船长打到彻底瞎了不可。"
            }
          ]
        },
        {
          "heading_zh": "工友之死",
          "lines": [
            {
              "original": "Raised my hand to wipe the sweat from my head",
              "zh": "我抬起手，擦头上的汗，"
            },
            {
              "original": "Damned old captain shot my buddy dead",
              "zh": "该死的老船长一枪打死了我的工友。"
            },
            {
              "original": "If you don't believe that my buddy's dead",
              "zh": "你若不信我的工友已经死了，"
            },
            {
              "original": "Just look at the hole in my buddy's head",
              "zh": "就看看我工友头上的那个洞。"
            }
          ]
        },
        {
          "heading_zh": "秃鹫",
          "lines": [
            {
              "original": "Captain walkin' up and down",
              "zh": "船长走来走去，"
            },
            {
              "original": "Buddy's lyin' on the burning ground",
              "zh": "工友躺在滚烫的地上。"
            },
            {
              "original": "Buzzards circling 'round the sky",
              "zh": "秃鹫在天空盘旋，"
            },
            {
              "original": "Buzzards sure know captain's gonna die",
              "zh": "秃鹫心里清楚，船长死期将至。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-san-francisco::Young Blood": {
    "album": "Joan Baez in San Francisco",
    "album_year": 1964,
    "title": "Young Blood",
    "category": "C",
    "songwriters": [
      "Jerry Leiber",
      "Mike Stoller",
      "Doc Pomus"
    ],
    "language": "en",
    "theme_zh": "少年在街角对戴黄丝带的姑娘一见钟情，结巴着问名字，跟到她家却被父亲喝退，整夜失眠。",
    "interpretation_zh": "杰里·莱伯、迈克·斯托勒与多克·波穆斯为漂流者乐队写的这首歌1957年3月发行，是单曲《Searchin'》的B面，却登上节奏布鲁斯榜冠军、流行榜第8位。1958年小样里，十七岁的贝兹在录音室独自唱这首少年心动的喜剧：原唱是男声组合的呼应式表演，她一个人要分饰少年、旁白与父亲的喝斥，没有观众捧场。少女唱“young blood”的痴迷，性别倒置带来俏皮感。她后来以严肃民谣著称，但这盘小样提醒人们，她的音乐胃口里一直有摇滚与节奏布鲁斯，披头士几年后也唱过这首歌。",
    "key_line_original": "I can't get you out of my mind",
    "key_line_zh": "我无法把你从脑海里赶走。",
    "listening_note_zh": "听她如何用一把吉他撑起原唱的呼应段落，结巴问名字的部分尤其生动。",
    "sources": [
      "https://en.wikipedia.org/wiki/Young_Blood_(The_Coasters_song)",
      "https://www.allmusic.com/song/young-blood-mt0011986153/",
      "https://www.beatlesbible.com/songs/young-blood/",
      "http://en.wikipedia.org/wiki/Joan_Baez_in_San_Francisco"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "少年看见姑娘站在街角，头发上系着黄丝带，忍不住喊出声来。副歌随即点题：年轻的血啊，我无法把你从脑海里赶走。一见钟情被唱成生理反应。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他看了一眼就“骨折”了，想走却瘸了，想说话却结巴，只能反复问她叫什么名字。夸张的身体喜剧是莱伯与斯托勒为漂流者乐队写的标志性手法。"
      },
      {
        "label_zh": "中间段",
        "meaning_zh": "他觉得这事太疯狂、姑娘太迷人，于是跟她一路回家；事情却变坏了，他撞见她父亲，被警告离他女儿远点。喜剧的障碍由父亲一句话完成。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "他整夜睡不着，眼看太阳升起，心里一直哭喊“你就是那个人”。副歌再起，痴迷没有解决，只有循环——这正是少年心动的样子。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（The Beatles Bible，The Beatles 版）",
      "url": "https://www.beatlesbible.com/songs/young-blood/",
      "provider": "The Beatles Bible",
      "version": "The Beatles 1963年 BBC 版",
      "notes": "未找到可信的 Joan Baez 版或 Shazam/Musixmatch/Genius 单曲歌词页，故链接披头士版歌词页；个别措辞与漂流者原唱及贝兹小样版可能不同。"
    }
  },
  "joan-baez-in-san-francisco::I Gave My Love a Cherry": {
    "album": "Joan Baez in San Francisco",
    "album_year": 1964,
    "title": "I Gave My Love a Cherry",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "一首谜语歌：无核的樱桃、无骨的小鸡、无尽的戒指、不哭的婴儿，答案都在事物未完成的状态里。",
    "interpretation_zh": "这首谜语歌的源头可追溯到约1430年的中世纪手稿《I Have a Young Sister》，后来在英国与阿巴拉契亚山区口传，常被当作摇篮曲。1958年小样里，十七岁的贝兹在录音室独自唱它，没有观众，问答三段全由她一人完成，像自问自答。谜底的智慧在于“未完成”：樱桃开花时无核，小鸡啄壳时无骨，戒指滚动时无尽，婴儿睡着时不哭。少女唱这首五百年前的歌，声音与谜语一样清澈。不同版本谜题数量从三个到十几个不等，有些把戒指换成“无尽的故事”，贝兹版以录音为准。",
    "key_line_original": "A baby when it's sleeping has no crying",
    "key_line_zh": "婴儿睡着的时候，不会哭泣。",
    "listening_note_zh": "听她问句与答句之间的停顿，像在等不存在的听者猜谜。",
    "sources": [
      "https://balladindex.org/Ballads/R123.html",
      "https://mainlynorfolk.info/cyril.tawney/songs/iwillgivemyloveanapple.html",
      "https://bushbanjo.net/songs_o/images/riddle_song_song.pdf",
      "http://en.wikipedia.org/wiki/Joan_Baez_in_San_Francisco"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统谜语歌，又名《The Riddle Song》；最早的同类文本见于约1430年英国图书馆Sloane手稿，后在英美口传，版本众多。现代编曲另有权利，此处只译传统文本。",
      "verse_selection_note_zh": "以下按最常见的四谜版本翻译（樱桃、小鸡、戒指、婴儿）；其他版本谜题数量与内容不一，如以“无尽的故事”替代戒指，不声称与贝兹录音逐字完全一致。",
      "source_url": "https://bushbanjo.net/songs_o/images/riddle_song_song.pdf",
      "sections": [
        {
          "heading_zh": "赠礼",
          "lines": [
            {
              "original": "I gave my love a cherry that has no stone",
              "zh": "我送给爱人一颗没有核的樱桃，"
            },
            {
              "original": "I gave my love a chicken that has no bone",
              "zh": "我送给爱人一只没有骨头的小鸡，"
            },
            {
              "original": "I gave my love a ring that has no end",
              "zh": "我送给爱人一枚没有尽头的戒指，"
            },
            {
              "original": "I gave my love a baby with no crying",
              "zh": "我送给爱人一个不会哭的婴儿。"
            }
          ]
        },
        {
          "heading_zh": "发问",
          "lines": [
            {
              "original": "How can there be a cherry that has no stone?",
              "zh": "怎会有没有核的樱桃？"
            },
            {
              "original": "How can there be a chicken that has no bone?",
              "zh": "怎会有没有骨头的小鸡？"
            },
            {
              "original": "How can there be a ring that has no end?",
              "zh": "怎会有没有尽头的戒指？"
            },
            {
              "original": "How can there be a baby with no crying?",
              "zh": "怎会有不会哭的婴儿？"
            }
          ]
        },
        {
          "heading_zh": "谜底",
          "lines": [
            {
              "original": "A cherry when it's blooming, it has no stone",
              "zh": "樱桃开花的时候，还没有核；"
            },
            {
              "original": "A chicken when it's pipping, it has no bone",
              "zh": "小鸡啄壳的时候，还没有骨头；"
            },
            {
              "original": "A ring when it's rolling, it has no end",
              "zh": "戒指滚动的时候，没有尽头；"
            },
            {
              "original": "A baby when it's sleeping, has no crying",
              "zh": "婴儿睡着的时候，不会哭泣。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-san-francisco::La Bamba": {
    "album": "Joan Baez in San Francisco",
    "album_year": 1964,
    "title": "La Bamba",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "es",
    "theme_zh": "一首墨西哥婚礼舞曲：跳班巴舞需要一点优雅与另一点小东西，歌者自称不是水手，而是船长。",
    "interpretation_zh": "《La Bamba》是墨西哥韦拉克鲁斯州的传统“哈罗乔颂歌”（son jarocho），常在婚礼上演奏，新人用脚把长丝带系成蝴蝶结；歌词历来即兴增删，有记录的段落数以百计。1958年同年，里奇·瓦伦斯的摇滚版使它风靡美国；而贝兹的小样也录于1958年，十七岁的她在录音室独自用西班牙语弹唱这首歌，只有一分钟左右，没有舞者也没有观众。她父亲是墨西哥人，西班牙语歌曲后来成为她曲目中重要的一脉，这首短小的《La Bamba》是早期的证据。她的版本取最通行的段落。",
    "key_line_original": "Yo no soy marinero, soy capitán",
    "key_line_zh": "我不是水手，我是船长。",
    "listening_note_zh": "全曲很短，听她吉他的切分节奏如何独自撑起本该由哈罗乔乐队演奏的舞曲。",
    "sources": [
      "https://www.davidspanish.com/songs/la-bamba/",
      "https://www.straightdope.com/21342649/what-s-the-classic-song-la-bamba-all-about",
      "http://en.wikipedia.org/wiki/Joan_Baez_in_San_Francisco",
      "https://music.apple.com/cd/album/joan-baez-in-san-francisco-1958-her-earliest-recordings/1480765136"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "墨西哥韦拉克鲁斯州传统哈罗乔颂歌，源头可追溯数百年，常用于婚礼舞蹈；歌词历来即兴，版本极多。现代改编（如摇滚版编曲）另有权利，此处只译传统西班牙语文本。",
      "verse_selection_note_zh": "以下按最通行的传统段落翻译；贝兹小样版约一分钟，取段简短，其他版本另有大量即兴段落，不声称与录音逐字完全一致。",
      "source_url": "https://www.davidspanish.com/songs/la-bamba/",
      "sections": [
        {
          "heading_zh": "跳班巴舞",
          "lines": [
            {
              "original": "Para bailar la Bamba",
              "zh": "要跳班巴舞，"
            },
            {
              "original": "Para bailar la Bamba se necesita una poca de gracia",
              "zh": "要跳班巴舞，需要一点优雅，"
            },
            {
              "original": "Una poca de gracia pa' mí, pa' ti",
              "zh": "一点优雅，为我，也为你，"
            },
            {
              "original": "Y arriba, y arriba",
              "zh": "来吧，向上，向上！"
            },
            {
              "original": "Por ti seré, por ti seré, por ti seré",
              "zh": "我将为你，我将为你，我将为你。"
            }
          ]
        },
        {
          "heading_zh": "我是船长",
          "lines": [
            {
              "original": "Yo no soy marinero",
              "zh": "我不是水手，"
            },
            {
              "original": "Yo no soy marinero, soy capitán",
              "zh": "我不是水手，我是船长，"
            },
            {
              "original": "Soy capitán, soy capitán",
              "zh": "我是船长，我是船长。"
            },
            {
              "original": "Bamba, bamba",
              "zh": "班巴，班巴，"
            },
            {
              "original": "Bamba, bamba",
              "zh": "班巴，班巴。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-san-francisco::Every Night": {
    "album": "Joan Baez in San Francisco",
    "album_year": 1964,
    "title": "Every Night",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "未婚先孕的姑娘每夜垂首哭泣，盼火车带她回家，盼孩子出生、自己死去，让青草长满坟头。",
    "interpretation_zh": "这首歌又名《Every Night When the Sun Goes In》或《Marbletown》，塞西尔·夏普1918年在北卡罗来纳从埃菲·米切尔处采集，歌词以“围裙”暗示怀孕：从前围裙垂得低，他冒雪来追；如今围裙顶到下巴，他到门口却不进来。1958年小样以它收尾，十七岁的贝兹在录音室独自唱这个被抛弃姑娘的故事，没有观众，副歌“真爱，别哭别哀”由她一人唱给自己听。少女唱绝望的母亲愿望——愿孩子坐在父亲膝上、自己死去——残酷而平静。她日后唱了许多女性命运的歌，这首小样是早期的例证。",
    "key_line_original": "I'm going away to Marbletown",
    "key_line_zh": "我要远走他乡，去大理石镇。",
    "listening_note_zh": "听副歌反复出现时的催眠感，像每夜重复的哭泣，与主歌的叙事形成对照。",
    "sources": [
      "https://mainlynorfolk.info/folk/songs/everynightwhenthesungoesin.html",
      "https://jonimitchell.com/music/lyricsprint.cfm?id=632",
      "https://archive.org/stream/in.ernet.dli.2015.59496/2015.59496.American-Ballada-Amp-Folk-Songs_djvu.txt",
      "http://en.wikipedia.org/wiki/Joan_Baez_in_San_Francisco"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "传统民歌，又名《Every Night When the Sun Goes In》/《Marbletown》（Roud 3611）；塞西尔·夏普1918年在北卡罗来纳采集。现代编曲另有权利，此处只译传统文本。",
      "verse_selection_note_zh": "以下按夏普采集的埃菲·米切尔文本翻译（含副歌）；其他版本段落顺序与措辞不一，贝兹版可能有删减，不声称与录音逐节完全一致。“围裙”一段暗示怀孕，译文保留原意象。",
      "source_url": "https://mainlynorfolk.info/folk/songs/everynightwhenthesungoesin.html",
      "sections": [
        {
          "heading_zh": "每夜哭泣",
          "lines": [
            {
              "original": "Every night when the sun goes in",
              "zh": "每夜当太阳落下，"
            },
            {
              "original": "Every night when the sun goes in",
              "zh": "每夜当太阳落下，"
            },
            {
              "original": "Every night when the sun goes in",
              "zh": "每夜当太阳落下，"
            },
            {
              "original": "I hang down my head and mournful cry",
              "zh": "我垂下头，悲伤地哭泣。"
            }
          ]
        },
        {
          "heading_zh": "副歌",
          "lines": [
            {
              "original": "True love, don't weep, true love, don't mourn",
              "zh": "真爱，别哭泣，真爱，别哀伤，"
            },
            {
              "original": "True love, don't weep, true love, don't mourn",
              "zh": "真爱，别哭泣，真爱，别哀伤，"
            },
            {
              "original": "True love, don't weep nor mourn for me",
              "zh": "真爱，别为我哭泣哀伤，"
            },
            {
              "original": "I'm going away to Marbletown",
              "zh": "我要远走他乡，去大理石镇。"
            }
          ]
        },
        {
          "heading_zh": "盼火车",
          "lines": [
            {
              "original": "I wish to the Lord that train would come",
              "zh": "我求主让那列火车快来，"
            },
            {
              "original": "I wish to the Lord that train would come",
              "zh": "我求主让那列火车快来，"
            },
            {
              "original": "I wish to the Lord that train would come",
              "zh": "我求主让那列火车快来，"
            },
            {
              "original": "To take me back where I come from",
              "zh": "带我回到我来的地方。"
            }
          ]
        },
        {
          "heading_zh": "围裙",
          "lines": [
            {
              "original": "It's once my apron hung down low",
              "zh": "从前我的围裙垂得低低的，"
            },
            {
              "original": "It's once my apron hung down low",
              "zh": "从前我的围裙垂得低低的，"
            },
            {
              "original": "It's once my apron hung down low",
              "zh": "从前我的围裙垂得低低的，"
            },
            {
              "original": "He'd follow me through both sleet and snow",
              "zh": "他冒着雨雪也要追随我。"
            },
            {
              "original": "It's now my apron's to my chin",
              "zh": "如今我的围裙顶到了下巴，"
            },
            {
              "original": "It's now my apron's to my chin",
              "zh": "如今我的围裙顶到了下巴，"
            },
            {
              "original": "It's now my apron's to my chin",
              "zh": "如今我的围裙顶到了下巴，"
            },
            {
              "original": "He'll face my door and won't come in",
              "zh": "他走到我门前，却不肯进来。"
            }
          ]
        },
        {
          "heading_zh": "愿望",
          "lines": [
            {
              "original": "I wish to the Lord my babe was born",
              "zh": "我求主让我的孩子出生，"
            },
            {
              "original": "A-sitting upon his pappy's knee",
              "zh": "坐在他爸爸的膝盖上，"
            },
            {
              "original": "And me, poor girl, was dead and gone",
              "zh": "而我这可怜的姑娘已经死去，"
            },
            {
              "original": "And the green grass growing over me",
              "zh": "青草在我坟头生长。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-italy::Farewel Angelina": {
    "album": "Joan Baez In Italy",
    "album_year": 1969,
    "title": "Farewel Angelina",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "在一连串荒诞、动荡的梦境意象中向安杰丽娜告别，叙述者认定自己必须离开，去寻找安静。",
    "interpretation_zh": "这是迪伦写下却多年未正式发行自己版本的歌，贝兹1965年的演唱反而成了它最早广为人知的面貌。歌里没有清楚的故事线，只有不断变形的画面：被盗的钟、空桌、海岸、纸牌人物、海盗、屋顶上的舞蹈与越来越失控的天空。告别因此不像情人间的争吵，更像一个人看着熟悉世界崩坏，决定抽身。贝兹唱得异常平稳克制，越是平静，意象的疯狂越显得无处安放；每节末尾天空的状态都在恶化，离开也从选择变成不得不然。",
    "key_line_original": "the sky is on fire and I must go",
    "key_line_zh": "天空燃着火，我必须走了。",
    "listening_note_zh": "留意每节结尾对天空的描写如何一步步升级，像警报声越来越近。 1967年米兰现场一人一琴，迪伦的告别歌在意大利观众面前唱来更像远行前的回望；本站复用《Farewell, Angelina》录音室版的中文解读。",
    "sources": [
      "https://www.bobdylan.com/songs/farewell-angelina/",
      "https://en.wikipedia.org/wiki/Farewell,_Angelina",
      "https://www.shazam.com/song/1791831350/farewell-angelina"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "开场便是一幅失序的图景：象征秩序的钟声被夺走，乐声迟缓，天空仿佛燃烧。叙述者没有解释缘由，只说自己必须追随那声音、必须离去，告别从一开始就带着被迫感。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他劝对方不要愤怒或责怪，也无须证明什么；海边一张空桌已经说明关系与生活的空缺。天空在颤抖，他的离开不是惩罚谁，而是承认局面无法挽回。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "纸牌里的王后与侍从离场，大批流浪者穿过守卫，曾经热闹的位置换了主人。世界像一局被打乱的牌，他说不久后再见，却更像给告别留一句体面的空话。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "斜眼海盗在阳光下开枪取乐，邻居还为每一声枪响喝彩。暴力被当成娱乐，天空也随之变色；他意识到再停留只会更危险，必须尽快脱身。"
      },
      {
        "label_zh": "第五节",
        "meaning_zh": "怪兽与小精灵在屋顶跳着旧式探戈，化妆师替死者合上眼睛，以免场面难堪。荒诞与死亡被粉饰成表演，天空也像感到羞耻，他只能赶快离开这场闹剧。"
      },
      {
        "label_zh": "第六节",
        "meaning_zh": "最后枪声、投石与绑在时钟上的炸弹一起出现，时间本身也被武器化。他任人给他安任何名字，只求去一个安静的地方；天空已经爆发，告别至此再无回旋。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Bob Dylan 官方站，作者版）",
      "url": "https://www.bobdylan.com/songs/farewell-angelina/",
      "provider": "Bob Dylan official site",
      "version": "Bob Dylan (songwriter)",
      "language": "en",
      "notes": "已打开验证：官方站页面标题为 Farewell, Angelina，载完整英文歌词及版权行。琼版另有 Shazam 页，见 sources。"
    }
  },
  "joan-baez-in-italy::Oh! Freedom": {
    "album": "Joan Baez In Italy",
    "album_year": 1969,
    "title": "Oh! Freedom",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "歌者宣告宁愿葬身坟墓、回到主身边得自由，也不愿做奴隶，并逐段告别哀叹与哭泣。",
    "interpretation_zh": "《Oh Freedom》由黑人灵歌《Before I'd Be a Slave》改编而来，内战后成为自由之歌，1906年亚特兰大种族屠杀的抗议中已被使用，后来成为民权运动的象征；奥黛塔与贝兹都与它紧密相连，贝兹1963年在华盛顿大游行上唱过它。值得注意的是，1958年小样里十七岁的她已在录音室独自唱这首歌——没有观众、没有游行队伍，只有少女与吉他。那时她还不是公众人物，却已把“宁死不做奴隶”的誓言唱得斩钉截铁。五年后这首歌随她站上林肯纪念堂的台阶，回头看这盘小样，像一份提前写好的宣言。",
    "key_line_original": "Before I'd be a slave, I'd be buried in my grave",
    "key_line_zh": "我宁愿葬身坟墓，也不愿做奴隶。",
    "listening_note_zh": "听她每段末尾“and be free”的落点，克制而坚定，与1963年大游行版本对照更见成长。 这是1967年米兰现场版，灵歌的自由呼喊在欧洲舞台上同样有力；完整译文复用本站已译的传统文本。",
    "sources": [
      "https://en.wikipedia.org/wiki/Oh_Freedom",
      "https://www.deepriver.site/spirituals/oh-freedom",
      "https://exhibits.temple.edu/s/william-still/page/african-americans-and-the-amer",
      "http://en.wikipedia.org/wiki/Joan_Baez_in_San_Francisco"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "非裔美国人自由歌曲，源于灵歌《Before I'd Be a Slave》；内战后成形，20世纪成为民权运动的重要歌曲。歌词在口传中不断增删段落，现代编曲另有权利，此处只译传统文本。",
      "verse_selection_note_zh": "以下按传统文本的常见段落翻译（自由、哀叹、哭泣、歌唱、欢呼）；不同版本段落顺序与增删不一，贝兹各时期演唱亦有差异，不声称与1958年录音逐节完全一致。",
      "source_url": "https://www.deepriver.site/spirituals/oh-freedom",
      "sections": [
        {
          "heading_zh": "自由",
          "lines": [
            {
              "original": "Oh, freedom! Oh, freedom!",
              "zh": "啊，自由！啊，自由！"
            },
            {
              "original": "Oh, freedom over me!",
              "zh": "啊，自由临到我身上！"
            },
            {
              "original": "And before I'd be a slave,",
              "zh": "我宁愿——"
            },
            {
              "original": "I'll be buried in my grave,",
              "zh": "葬身坟墓，"
            },
            {
              "original": "And go home to my Lord and be free.",
              "zh": "回到我主身边，得享自由，也不做奴隶。"
            }
          ]
        },
        {
          "heading_zh": "不再哀叹",
          "lines": [
            {
              "original": "No more moaning, no more moaning,",
              "zh": "不再哀叹，不再哀叹，"
            },
            {
              "original": "No more moaning over me!",
              "zh": "哀叹不再临到我身上！"
            },
            {
              "original": "And before I'd be a slave,",
              "zh": "我宁愿——"
            },
            {
              "original": "I'll be buried in my grave,",
              "zh": "葬身坟墓，"
            },
            {
              "original": "And go home to my Lord and be free.",
              "zh": "回到我主身边，得享自由，也不做奴隶。"
            }
          ]
        },
        {
          "heading_zh": "不再哭泣",
          "lines": [
            {
              "original": "No more weeping, no more weeping,",
              "zh": "不再哭泣，不再哭泣，"
            },
            {
              "original": "No more weeping over me!",
              "zh": "哭泣不再临到我身上！"
            },
            {
              "original": "And before I'd be a slave,",
              "zh": "我宁愿——"
            },
            {
              "original": "I'll be buried in my grave,",
              "zh": "葬身坟墓，"
            },
            {
              "original": "And go home to my Lord and be free.",
              "zh": "回到我主身边，得享自由，也不做奴隶。"
            }
          ]
        },
        {
          "heading_zh": "将有歌唱",
          "lines": [
            {
              "original": "There'll be singing, there'll be singing,",
              "zh": "将有歌唱，将有歌唱，"
            },
            {
              "original": "There'll be singing over me!",
              "zh": "歌唱将临到我身上！"
            },
            {
              "original": "And before I'd be a slave,",
              "zh": "我宁愿——"
            },
            {
              "original": "I'll be buried in my grave,",
              "zh": "葬身坟墓，"
            },
            {
              "original": "And go home to my Lord and be free.",
              "zh": "回到我主身边，得享自由，也不做奴隶。"
            }
          ]
        },
        {
          "heading_zh": "将有欢呼",
          "lines": [
            {
              "original": "There'll be shouting, there'll be shouting,",
              "zh": "将有欢呼，将有欢呼，"
            },
            {
              "original": "There'll be shouting over me!",
              "zh": "欢呼将临到我身上！"
            },
            {
              "original": "And before I'd be a slave,",
              "zh": "我宁愿——"
            },
            {
              "original": "I'll be buried in my grave,",
              "zh": "葬身坟墓，"
            },
            {
              "original": "And go home to my Lord and be free.",
              "zh": "回到我主身边，得享自由，也不做奴隶。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-italy::Yesterday": {
    "album": "Joan Baez In Italy",
    "album_year": 1969,
    "title": "Yesterday",
    "category": "C",
    "songwriters": [
      "John Lennon",
      "Paul McCartney"
    ],
    "language": "en",
    "theme_zh": "失去爱人后，一个人怀念烦恼似乎还很遥远的昨天。",
    "interpretation_zh": "这首1965年由列侬—麦卡特尼署名、主要由保罗·麦卡特尼写成的歌，把失恋写得异常克制：没有控诉，只有时间感的崩塌。昨天烦恼仿佛远在天边，今天却已住进生活；爱曾经像一场容易的游戏，如今只想找个地方躲起来。歌者不断追问对方为何离开，又承认也许是自己说错了话，于是怀念并不纯粹甜美，还带着自责。琼·贝兹在民谣现场唱这首流行经典，也说明1960年代中期，民谣与摇滚青年文化早已彼此渗透。",
    "key_line_original": "Oh, I believe in yesterday",
    "key_line_zh": "哦，我仍然相信昨天。",
    "listening_note_zh": "1967年米兰Teatro Lirico现场、独唱加一把吉他：没有披头士原版的弦乐，贝兹清亮的嗓音把这首歌还原成一首近乎民谣的自白，现场的安静反而放大了孤单。",
    "sources": [
      "https://www.shazam.com/song/1440943201/yesterday-live"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段：烦恼来到眼前",
        "meaning_zh": "回望昨天，烦恼似乎还很遥远；如今它们像要长久停留，歌者只能说自己仍相信那个已经过去的昨天。"
      },
      {
        "label_zh": "第二段：突然的阴影",
        "meaning_zh": "变化来得突然，歌者觉得自己只剩从前的一半，一道阴影笼罩着他，昨天也仿佛在一瞬间降临又远去。"
      },
      {
        "label_zh": "副歌式追问：她为何离开",
        "meaning_zh": "他不知道她为何必须走，她也不肯说明；他怀疑自己说错了什么，因此越发渴望回到昨天。"
      },
      {
        "label_zh": "第三段：爱曾很容易",
        "meaning_zh": "昨天爱像一场容易玩的游戏，今天却需要一个藏身之处；这组对照是全歌最核心的失落感。"
      },
      {
        "label_zh": "结尾：重复与哼唱",
        "meaning_zh": "追问和怀念再次出现，最后化作无词的哼唱，像话说到尽头，只剩下旋律里的叹息。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（外部链接）",
      "url": "https://www.shazam.com/song/1440943201/yesterday-live",
      "provider": "Shazam",
      "version": "Paul McCartney 现场版（原作者演唱，非 Joan Baez 版）",
      "notes": "未找到可信的 Joan Baez 版歌词页；此页为麦卡特尼现场版，歌词与贝兹所唱的英文原词基本相同，署名为 John Lennon、Paul McCartney。"
    }
  },
  "joan-baez-in-italy::Blowin' in the Wind": {
    "album": "Joan Baez In Italy",
    "album_year": 1969,
    "title": "Blowin' in the Wind",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "一连串关于自由、战争与冷漠的提问，答案仿佛就在风中飘荡。",
    "interpretation_zh": "迪伦1962年写下这首歌时年仅二十一岁。它不给结论，只把问题一个个抛向听众：一个人要走多少路才算成人，炮弹要飞多少次才会被永远禁止，人们要装作看不见多久。所谓答案在风中，既可以理解为答案无处不在、显而易见，也可以理解为它飘忽难握、至今未被抓住。正是这种开放性，让它成为1960年代民权与反战运动的共同语言，也让每一代听众都觉得这些问题是在问自己。",
    "key_line_original": "The answer is blowin' in the wind",
    "key_line_zh": "答案就在风中飘荡。",
    "listening_note_zh": "1967年米兰Teatro Lirico现场、独唱加一把吉他：贝兹不煽情、不喊口号，以平稳清澈的歌声逐句发问，意大利听众面前的这首美国抗议歌，因而更像一场跨越国界的良心诘问。",
    "sources": [
      "https://www.bobdylan.com/songs/blowin-wind/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段：成人、和平与炮火",
        "meaning_zh": "从一个人走过的路、白鸽飞越的海，问到炮弹何时被永远禁止，问题由成长扩展到战争；副歌说答案在风中。"
      },
      {
        "label_zh": "第二段：自由与装作看不见",
        "meaning_zh": "山能存在多少年才被冲入海，有些人要存在多少年才被允许自由，人又能多少次转过头假装没看见。"
      },
      {
        "label_zh": "第三段：抬头、倾听与死亡",
        "meaning_zh": "人要多少次抬头才能看见天空，要有几双耳朵才能听见哭声，又要死多少人，才明白死者已经太多。"
      },
      {
        "label_zh": "副歌：答案在风中",
        "meaning_zh": "每段之后重复的副歌不提供具体方案，而是把责任交还给听众：答案也许就在身边，只是没人愿意抓住。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（外部链接）",
      "url": "https://www.bobdylan.com/songs/blowin-wind/",
      "provider": "Bob Dylan 官方网站",
      "version": "Bob Dylan 原作者版官方歌词页",
      "notes": "迪伦官网刊载的权威文本，页脚标注1962年版权；贝兹现场演唱的段落顺序可能与官网文本略有出入。"
    }
  },
  "joan-baez-in-italy::There But for Fortune": {
    "album": "Joan Baez In Italy",
    "album_year": 1969,
    "title": "There But for Fortune",
    "category": "C",
    "songwriters": [
      "Phil Ochs"
    ],
    "language": "en",
    "theme_zh": "命运与同情：若非际遇不同，你我也可能落到同样境地",
    "interpretation_zh": "Phil Ochs写于1963年前后的这首歌，是贝兹早期最著名的当代作品之一，单曲曾进入美国与英国榜单。它不用说教口吻，而是逐一请听者看监狱、流浪者、醉汉与战火废墟，再把判断收回到一句谦卑的自省：人与人的差别常常只隔着一层运气。贝兹清亮而克制的演唱，让同情不流于怜悯，而成为对自身位置的清醒认识，也为整张专辑定下基调。",
    "key_line_original": "There, but for fortune, go you or I",
    "key_line_zh": "若不是命运眷顾，落到那地步的便是你或我",
    "listening_note_zh": "注意每段结尾同一句的回落，最后一段由“你或我”变成“你和我”，视野从个人扩大到整个国家。 1967年米兰现场版，菲尔·奥克斯的歌唱给异国听众，命运无常的叹息不需翻译也能抵达；中文内容复用1964年版条目。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez/5",
      "https://www.shazam.com/song/713902219/there-but-for-fortune"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "歌者请人去看监狱与牢房，看那个生命已经枯萎的囚犯；她说自己能举出许多理由说明，换作命运稍有不同，站在那里的可能就是你我。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "画面转到小巷与火车旁，流浪者在雨中露宿。贫困不再是抽象概念，而是一个具体的人；歌者再次提醒，安全与体面并不全靠个人努力得来。"
      },
      {
        "label_zh": "第三段",
        "meaning_zh": "地板上的威士忌污渍与踉跄走出酒馆的醉汉，成为第三个例子。成瘾与堕落被写得平静，没有猎奇，也没有居高临下的责备。"
      },
      {
        "label_zh": "第四段",
        "meaning_zh": "最后她把目光投向遭受轰炸的国家与曾经高耸建筑的废墟，称呼对象也从年轻人变成年轻的土地：战争的受害者同样可能是我们。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Joan Baez版）",
      "url": "https://www.shazam.com/song/713902219/there-but-for-fortune",
      "provider": "Shazam (Apple)",
      "version": "Joan Baez版（页面标注收录于The First 10 Years）",
      "language": "en",
      "notes": "已实际打开验证标题、演唱者、作者与完整歌词。"
    }
  },
  "joan-baez-in-italy::Kumbaya": {
    "album": "Joan Baez In Italy",
    "album_year": 1969,
    "title": "Kumbaya",
    "category": "A",
    "songwriters": [
      "Traditional (African-American spiritual)"
    ],
    "language": "en",
    "theme_zh": "祈求临近：有人哭泣、有人歌唱、有人祈祷时，请主来到身边。",
    "interpretation_zh": "这是1962年现场版，贝兹独唱配吉他，唱一首源自美国东南沿海非裔社群的灵歌。“Kumbaya”意为“请来到这里”，最初是困苦中的人向神发出的呼求：有人哭泣、有人祈祷、有人歌唱，请主临近。后来它成了营火歌，甚至被误解为天真的口号，但贝兹的演唱提醒我们它的根是苦难与盼望。她唱得朴素克制，重复的呼唤像一圈人围坐着彼此扶持，现场的安静正是这首歌的力量。",
    "key_line_original": "Kum ba yah, my Lord, kum ba yah",
    "key_line_zh": "主啊，请来到这里，请来到这里。",
    "listening_note_zh": "不要只当营火歌听；留意她每遍重复时语气的细微变化，现场版的克制让祈求更真切。 1967年米兰现场版，观众席的安静让这首祈求临近的灵歌更像共同祈祷；完整译文复用本站传统文本。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert",
      "https://www.classical-music.com/articles/kumbaya-my-lord-lyrics",
      "https://balladindex.org/Ballads/FSWB368D.html"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "《Kumbaya》（又作 Kum ba yah）是非裔美国灵歌，1920年代已在佐治亚与南北卡罗来纳沿海的古拉文化中被记录，标题源于“Come by here”（请来到这里）。它在1950至60年代民歌复兴中广为流传。",
      "verse_selection_note_zh": "以下依最常见的流传文本译出四段；各版本段落次序与“有人……”的意象互有增减，不声称逐字等同贝兹现场所唱。",
      "source_url": "https://www.classical-music.com/articles/kumbaya-my-lord-lyrics",
      "sections": [
        {
          "heading_zh": "第一段·呼求",
          "lines": [
            {
              "original": "Kum ba yah, my Lord, kum ba yah",
              "zh": "主啊，请来到这里，请来到这里；"
            },
            {
              "original": "Kum ba yah, my Lord, kum ba yah",
              "zh": "主啊，请来到这里，请来到这里；"
            },
            {
              "original": "Kum ba yah, my Lord, kum ba yah",
              "zh": "主啊，请来到这里，请来到这里；"
            },
            {
              "original": "O Lord, kum ba yah",
              "zh": "哦主啊，请来到这里。"
            }
          ]
        },
        {
          "heading_zh": "第二段·有人哭泣",
          "lines": [
            {
              "original": "Someone's crying, Lord, kum ba yah",
              "zh": "有人在哭泣，主啊，请来到这里；"
            },
            {
              "original": "Someone's crying, Lord, kum ba yah",
              "zh": "有人在哭泣，主啊，请来到这里；"
            },
            {
              "original": "Someone's crying, Lord, kum ba yah",
              "zh": "有人在哭泣，主啊，请来到这里；"
            },
            {
              "original": "O Lord, kum ba yah",
              "zh": "哦主啊，请来到这里。"
            }
          ]
        },
        {
          "heading_zh": "第三段·有人歌唱",
          "lines": [
            {
              "original": "Someone's singing, Lord, kum ba yah",
              "zh": "有人在歌唱，主啊，请来到这里；"
            },
            {
              "original": "Someone's singing, Lord, kum ba yah",
              "zh": "有人在歌唱，主啊，请来到这里；"
            },
            {
              "original": "Someone's singing, Lord, kum ba yah",
              "zh": "有人在歌唱，主啊，请来到这里；"
            },
            {
              "original": "O Lord, kum ba yah",
              "zh": "哦主啊，请来到这里。"
            }
          ]
        },
        {
          "heading_zh": "第四段·有人祈祷",
          "lines": [
            {
              "original": "Someone's praying, Lord, kum ba yah",
              "zh": "有人在祈祷，主啊，请来到这里；"
            },
            {
              "original": "Someone's praying, Lord, kum ba yah",
              "zh": "有人在祈祷，主啊，请来到这里；"
            },
            {
              "original": "Someone's praying, Lord, kum ba yah",
              "zh": "有人在祈祷，主啊，请来到这里；"
            },
            {
              "original": "O Lord, kum ba yah",
              "zh": "哦主啊，请来到这里。"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-italy::A City Called Heaven": {
    "album": "Joan Baez In Italy",
    "album_year": 1969,
    "title": "A City Called Heaven",
    "category": "A",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "一个孤苦无依的朝圣者，听说有一座名为天堂的城，便决意以那里为家。",
    "interpretation_zh": "这是一首非裔美国灵歌。歌中的天堂既是信仰中的归宿，也承载着奴隶制与种族压迫下对自由之地的渴望：现世无家、无望、亲人也不能接纳自己，于是远方那座城成为尊严与安息的象征。母亲已抵达荣耀，父亲仍在罪中行走，兄弟姐妹不认他，只因他想进入那座城——这几句把家庭的裂痕与救赎的孤独写得极为动人。贝兹以民谣歌手的清澈嗓音演唱它，让这首灵歌在欧洲音乐厅里仍保留着朝圣者的疲惫与坚定。",
    "key_line_original": "I've heard of a city called heaven",
    "key_line_zh": "我听说有一座城，名叫天堂。",
    "listening_note_zh": "1967年米兰Teatro Lirico现场、独唱加一把吉他：贝兹放慢速度、留出停顿，仿佛一步一歇地赶路，现场的空旷感正贴合歌中朝圣者的孤单。",
    "sources": [
      "https://www.hymnlyrics.org/hymns_spirituals/city_called_heaven.php",
      "https://christianmusicandhymns.com/2023/03/city-called-heaven-lyrics-story-and-video.html"
    ],
    "verse_sections": null,
    "full_translation": {
      "background_zh": "《A City Called Heaven》又作《City Called Heaven》，是流传已久的非裔美国灵歌，作者不详，属传统公共领域文本；不同歌集与演唱者之间词句互有出入，例如首段第二句有“被抛在这广阔世界里独自一人”与“被留在这旧世界里独自一人”等异文。以下译自通行传统文本，并非对琼·贝兹现场演唱的逐字听写，贝兹实际所唱段落与词句可能略有不同。",
      "verse_selection_note_zh": "选取通行版本的两段主歌及反复出现的副歌部分完整译出；个别歌集另有描写天堂城墙街道的段落，本页未收，以免把不同传统异文混为一谈。",
      "source_url": "https://www.hymnlyrics.org/hymns_spirituals/city_called_heaven.php",
      "sections": [
        {
          "heading_zh": "第一段",
          "lines": [
            {
              "original": "I am a poor pilgrim of sorrow",
              "zh": "我是一个满怀忧伤的可怜朝圣者"
            },
            {
              "original": "I'm tossed in this wide world alone",
              "zh": "在这广阔世界里被抛来抛去，独自一人"
            },
            {
              "original": "No hope have I for tomorrow",
              "zh": "对明天，我没有一点希望"
            },
            {
              "original": "I've started to make heaven my home",
              "zh": "我已启程，要把天堂当作我的家"
            }
          ]
        },
        {
          "heading_zh": "副歌",
          "lines": [
            {
              "original": "Sometimes I am tossed and driven, Lord",
              "zh": "有时我被风浪抛掷、被驱赶，主啊"
            },
            {
              "original": "Sometimes I don't know where to roam",
              "zh": "有时我不知道该往哪里流浪"
            },
            {
              "original": "I've heard of a city called heaven",
              "zh": "我听说有一座城，名叫天堂"
            },
            {
              "original": "I've started to make it my home",
              "zh": "我已启程，要把那里当作我的家"
            }
          ]
        },
        {
          "heading_zh": "第二段",
          "lines": [
            {
              "original": "My mother has reached that pure glory",
              "zh": "我的母亲已经抵达那纯净的荣耀之地"
            },
            {
              "original": "My father's still walking in sin",
              "zh": "我的父亲仍在罪中行走"
            },
            {
              "original": "My brothers and sisters won't own me",
              "zh": "我的兄弟姐妹不肯认我"
            },
            {
              "original": "Because I am trying to get in",
              "zh": "只因为我正努力想要进入那座城"
            }
          ]
        },
        {
          "heading_zh": "副歌（重复）",
          "lines": [
            {
              "original": "Sometimes I am tossed and driven, Lord",
              "zh": "有时我被风浪抛掷、被驱赶，主啊"
            },
            {
              "original": "Sometimes I don't know where to roam",
              "zh": "有时我不知道该往哪里流浪"
            },
            {
              "original": "I've heard of a city called heaven",
              "zh": "我听说有一座城，名叫天堂"
            },
            {
              "original": "I've started to make it my home",
              "zh": "我已启程，要把那里当作我的家"
            }
          ]
        }
      ]
    },
    "lyrics_link": null
  },
  "joan-baez-in-italy::Saigon Bridge": {
    "album": "Joan Baez In Italy",
    "album_year": 1969,
    "title": "Saigon Bridge",
    "category": "C",
    "songwriters": [
      "Joan Baez",
      "Nina Dusheck (lyrics)"
    ],
    "language": "en",
    "theme_zh": "士兵向西贡新娘告别，去阻挡一股不见海的潮汐，连番追问要死多少人、杀多少孩子，潮水才会静止。",
    "interpretation_zh": "贝兹与Nina Dusheck合作的反越战歌，是《Joan》的收尾曲，Apple Music评介称之为政治意味浓厚的作品。潮汐是全歌的核心隐喻：它穿过丛林、绕过树木，有人说它黄、有人说它红，死后便都不重要——冷战的意识形态标签在尸体面前失效。歌还讽刺征兵话术：把年轻人带离街头、教他们有用的手艺、幸运的还有薪水。告别因此不是私人抒情，而是对战争机器的质问。",
    "key_line_original": "How many children must we kill",
    "key_line_zh": "我们必须杀死多少孩子？",
    "listening_note_zh": "听铜管编配的阴森感与告别句的重复，像潮水一次次涌回。 唱片封面误印为“Saigon Bridge”，实为《Saigon Bride》；1967年米兰唱起西贡新娘，反战之意正浓。中文内容复用《Joan》专辑条目。",
    "sources": [
      "http://en.wikipedia.org/wiki/Joan_(album)",
      "https://music.apple.com/us/song/saigon-bride/712134523"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "他向忧郁的西贡新娘告别，要去阻挡一股从未见过海的潮汐；它穿过丛林、绕过树木，有人说它黄、有人说它红，死了便都不重要。战争先被写成自然灾害。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他连番追问：要多少死人才能筑起不破的堤坝，要杀多少孩子才能让波浪静止？奇迹如今代价高昂，人们却付得起。质问把反战立场说得毫不含糊。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "歌转而讽刺征兵的说辞：把年轻人带离街头、送去他们独自绝不会去的地方，教他们有用的手艺，幸运的男孩甚至有薪水。温情话术掩盖的是送死。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "人们为法老的陵墓而死，子宫仍源源不断；要多少人才能征服火星、多少死者才能抵达星辰？最后告别与潮汐的画面重现，问题仍无答案。这一段的情绪在此收束。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，琼·贝兹版）",
      "url": "https://music.apple.com/us/song/saigon-bride/712134523",
      "provider": "Apple Music",
      "version": "Joan Baez",
      "language": "en",
      "notes": "已打开验证：Saigon Bride by Joan Baez，1967，时长3:15，页面标题标注 Song with Lyrics；歌词正文在Apple Music应用内显示。"
    }
  },
  "joan-baez-in-italy::It's All Over Now, Baby Blue": {
    "album": "Joan Baez In Italy",
    "album_year": 1969,
    "title": "It's All Over Now, Baby Blue",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "对 Baby Blue 的决绝告别：带上能带走的，离开旧生活，因为一切已经结束，只能重新开始。",
    "interpretation_zh": "这首歌1965年先出现在迪伦自己的专辑中，歌词受象征主义诗歌影响，人物与意象层层叠叠：孤儿、圣徒、赌徒、画家、水手、军队与流浪汉。Baby Blue 究竟是谁，历来猜测不断，有人联想到贝兹、民谣听众或迪伦自己，但并无定论，不必坐实。贝兹同年翻唱它，处境本身就耐人寻味——她用近乎圣洁的高音唱出驱逐与告别，使残酷的话听来像祝福。电吉他的加入也让这首歌成为她告别纯民谣阶段的标志之一。",
    "key_line_original": "it's all over now, Baby Blue",
    "key_line_zh": "一切都结束了，宝贝蓝。",
    "listening_note_zh": "留意副歌式收束句每次落下时，语气是冷静宣判还是温柔放手。 1967年米兰现场版，迪伦的告别歌唱得干脆利落；中文内容复用1965年录音室版条目。",
    "sources": [
      "https://www.bobdylan.com/songs/its-all-over-now-baby-blue",
      "https://en.wikipedia.org/wiki/It's_All_Over_Now,_Baby_Blue",
      "https://www.shazam.com/song/295743821/its-all-over-now-baby-blue"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "开场就是逐客令：现在必须走，只能带走自以为能留下的东西，而且要快。持枪的孤儿与走来的圣徒同时出现，旧世界既危险又像在举行一场审判。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "公路属于敢赌的人，叙述者劝对方凭直觉上路，把偶然得来的经验当行囊。空手的画家在床单上涂抹怪图案，连天空都在脚下折叠，熟悉的住所已不再可靠。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "晕船的水手与驯鹿军队都在往家走，刚离开的恋人带走了地板上的毯子，连地毯都在移动。所有依托都在撤退，留下的人只能承认关系与时代一同结束。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "最后他劝对方抛下垫脚石与已逝之人，因为死者不会跟随；门口敲门的流浪汉穿着他旧日的衣服，像过去的自己找上门来。划一根火柴，重新开始，是唯一的出路。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Bob Dylan 官方站，作者版）",
      "url": "https://www.bobdylan.com/songs/its-all-over-now-baby-blue",
      "provider": "Bob Dylan official site",
      "version": "Bob Dylan (songwriter)",
      "language": "en",
      "notes": "已打开验证：官方站页面标题与完整英文歌词无误。琼版 Shazam 页见 sources，个别词句与作者版略有出入。"
    }
  },
  "joan-baez-in-italy::Where Have All the Flowers Gone": {
    "album": "Joan Baez In Italy",
    "album_year": 1969,
    "title": "Where Have All the Flowers Gone",
    "category": "C",
    "songwriters": [
      "Pete Seeger",
      "Joe Hickerson"
    ],
    "language": "en",
    "theme_zh": "花、姑娘、青年、士兵与坟墓循环相接，追问人类何时才能学会不再重蹈战争覆辙。",
    "interpretation_zh": "皮特·西格1955年写下前三段，灵感来自肖洛霍夫《静静的顿河》中引用的乌克兰民歌；1960年乔·希克森补上士兵与坟墓两段，使它成为首尾相连的循环之歌。花被姑娘摘走，姑娘嫁给青年，青年穿上军装，士兵走进坟墓，坟墓上又开满鲜花——没有一句口号，战争的代价却在日常生活的链条里显形。每段末尾的追问“他们何时才能学会”，到最后悄悄变成“我们何时才能学会”，听众再也不能置身事外。贝兹另唱过它的德语版，此处为英文版。",
    "key_line_original": "Oh, when will they ever learn?",
    "key_line_zh": "哦，他们究竟何时才能学会？",
    "listening_note_zh": "1967年米兰Teatro Lirico现场、独唱加一把吉他：贝兹以近乎摇篮曲的平稳节奏唱完这个循环，越是平静，坟墓上重新开花的画面越令人不安。",
    "sources": [
      "https://www.shazam.com/song/261183400/where-have-all-the-flowers-gone",
      "https://balladindex.org/Ballads/DTwherfl.html"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段：花去了哪里",
        "meaning_zh": "时光流逝，花都去了哪里？原来被姑娘们一朵朵摘走了；歌者随即追问，他们何时才能学会。"
      },
      {
        "label_zh": "第二段：姑娘去了哪里",
        "meaning_zh": "年轻的姑娘们去了哪里？她们都已嫁作人妇，青春在岁月里悄然转手。"
      },
      {
        "label_zh": "第三段：青年去了哪里",
        "meaning_zh": "年轻的男子去了哪里？他们都穿上了军装——循环在此由生活转向战争。"
      },
      {
        "label_zh": "第四段：士兵去了哪里",
        "meaning_zh": "士兵们去了哪里？他们都走进了坟墓，战争的结局被一句平静的问答揭开。"
      },
      {
        "label_zh": "第五段：坟墓去了哪里",
        "meaning_zh": "坟墓上开满鲜花，故事回到起点；最后的追问由“他们”变成“我们”，暗示若不学习，循环还会重演。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（外部链接）",
      "url": "https://www.shazam.com/song/261183400/where-have-all-the-flowers-gone",
      "provider": "Shazam",
      "version": "Pete Seeger 原作者版（非 Joan Baez 版）",
      "notes": "Shazam 页署名 Joe Hickerson 与 Pete Seeger；贝兹在 Farewell, Angelina 专辑中另有德语版 Sagt Mir wo die Blumen sind，本专辑所唱为英文版。"
    }
  },
  "joan-baez-in-italy::God's On Our Side": {
    "album": "Joan Baez In Italy",
    "album_year": 1969,
    "title": "God's On Our Side",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "一堂反讽的美国史课：每一次战争，人们都说上帝站在我们这边——直到核武器与犹大之问。",
    "interpretation_zh": "据贝兹说，这是她学会的第一首迪伦歌；1963年她与迪伦在蒙特雷、纽波特合唱过，现场版收进本专辑时，迪伦自己的录音室版还没发行。歌词九节，从中西部少年的爱国教育写起，逐一点名对原住民的屠杀、美西战争、内战、两次世界大战、大屠杀后的德国、冷战与核武器，最后问：犹大出卖耶稣时，上帝站在他那边吗？旋律借自多米尼克·比汉的《The Patriot Game》，引发过争议。贝兹1963年现场唱得庄严克制，反讽因此更锋利：她像唱圣歌一样唱质疑。",
    "key_line_original": "If God's on our side, he'll stop the next war",
    "key_line_zh": "如果上帝站在我们这边，他会阻止下一场战争。",
    "listening_note_zh": "听每节末尾“上帝站在……这边”的主语变化：从我们、他们到我，最后变成一个条件句。 封面题作“God's On Our Side”，即迪伦的《With God on Our Side》；1967年米兰现场，一堂反讽的美国史课。中文内容复用1963年现场版条目。",
    "sources": [
      "https://www.bobdylan.com/songs/god-our-side/",
      "https://en.wikipedia.org/wiki/With_God_on_Our_Side_(song)",
      "https://www.allmusic.com/song/with-god-on-our-side-mt0003416855",
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert,_Part_2"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "我的名字不重要，年龄更不重要，我来自中西部，从小被教导守法，并相信我生活的土地有上帝站在它那边。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "历史书讲得真好：骑兵冲锋，原住民倒下；这个国家还年轻，上帝站在它那边。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "美西战争与内战都过去了，英雄的名字要背下来——他们手里有枪，上帝站在他们那边。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "第一次世界大战结束了，我始终没弄清为什么打；但我学会了自豪地接受，因为上帝站在你这边时，死人不必数。"
      },
      {
        "label_zh": "第五、六节",
        "meaning_zh": "二战结束，我们原谅了德国人、成了朋友；尽管他们在焚尸炉里杀了六百万人，如今上帝也站在他们那边。我一生被教导憎恨俄国人，下一场战争若来就得跟他们打，还要勇敢接受，因为上帝站在我这边。"
      },
      {
        "label_zh": "末三节",
        "meaning_zh": "如今有了化学武器，一按按钮世界就毁灭，而上帝站在你这边时你从不提问。许多个黑夜我都在想：耶稣被一吻出卖，犹大那边有上帝吗？这得你自己判断。我离开时疲惫不堪，只剩一句：如果上帝真站在我们这边，他会阻止下一场战争。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Bob Dylan 官方站）",
      "url": "https://www.bobdylan.com/songs/god-our-side/",
      "provider": "Bob Dylan 官方站",
      "version": "Bob Dylan 原版歌词页",
      "notes": "已打开核实为迪伦官方歌词页；贝兹1963年现场版歌词与原版大体相同，个别词句有出入。本曲只收在立体声版中，单声道版以《Railroad Bill》《Rambler Gambler》替代。"
    }
  },
  "joan-baez-in-italy::(We Want Our) Freedom Now": {
    "album": "Joan Baez In Italy",
    "album_year": 1969,
    "title": "(We Want Our) Freedom Now",
    "category": "D",
    "songwriters": [
      "Traditional"
    ],
    "language": "en",
    "theme_zh": "以“我们现在就要自由”为核心呼喊的民权运动自由歌，拒绝把自由推迟到遥远的将来。",
    "interpretation_zh": "需要先说明不确定性：这首歌在专辑上署名“传统”，但确切的作者与定型文本难以考证，未找到可信的完整歌词页。它更像民权运动中反复呼喊的口号式自由歌——“Freedom now（现在就要自由）”本就是1960年代民权与反战集会的核心口号，贝兹1968年在新港民谣节也以这首歌收尾。把它与《Oh, Freedom》那类源自灵歌的自由歌区分开很重要：两者精神相通，但并非同一首歌。此处只概括其呼喊的含义，不虚构具体段落。",
    "key_line_original": "We want our freedom now",
    "key_line_zh": "我们现在就要我们的自由。",
    "listening_note_zh": "1967年米兰Teatro Lirico现场、独唱加一把吉他：一个人的声音喊出集体的口号，欧洲音乐厅与美国街头集会之间的距离，在这一刻被歌声拉近。",
    "sources": [
      "https://www.counterpunch.org/2019/08/28/algerians-patiently-protest/",
      "https://www.moshpit.com/joan-baez-newport-folk-festival-jul-26-1968/",
      "https://en.wikipedia.org/wiki/Oh_Freedom"
    ],
    "verse_sections": [
      {
        "label_zh": "核心呼喊：现在就要自由",
        "meaning_zh": "全歌围绕“我们现在就要自由”这一句反复展开，关键词是“现在”——自由不是恩赐，也不能无限期等待。"
      },
      {
        "label_zh": "呼喊的语境：民权运动",
        "meaning_zh": "“Freedom now”是1960年代美国民权抗议的标志性口号，歌声把街头集会的集体诉求带进音乐厅。"
      },
      {
        "label_zh": "与灵歌传统的关联",
        "meaning_zh": "它与《Oh, Freedom》等源自非裔美国灵歌的自由歌精神相承，但文本与曲调并不相同，不应混为一谈；其确切来源仍待考证。"
      },
      {
        "label_zh": "收尾功能：以口号作结",
        "meaning_zh": "贝兹常把这类呼喊放在演出后段或结尾，让听众带着一句可以带走、可以一起喊的话离场。"
      }
    ],
    "full_translation": null,
    "lyrics_link": null
  },
  "joan-baez-in-italy::We Shall Overcome": {
    "album": "Joan Baez In Italy",
    "album_year": 1969,
    "title": "We Shall Overcome",
    "category": "D",
    "songwriters": [
      "Traditional",
      "Zilphia Horton",
      "Guy Carawan",
      "Frank Hamilton",
      "Pete Seeger"
    ],
    "language": "en",
    "theme_zh": "民权运动的颂歌：我们终将克服、手牵手同行、和平生活、获得自由——而且我们不害怕。",
    "interpretation_zh": "这首歌源于黑人福音歌与劳工歌，经泽尔菲娅·霍顿、皮特·西格、盖伊·卡拉万等人传唱改编，成为民权运动的标志。贝兹这一版1963年5月录于伯明翰的迈尔斯学院，正是民权示威者遭大规模逮捕的那一天，所以它不只是演唱，而是身在现场的见证。版权上，美国法院2017年认定其核心词曲与更早的公版版本差异太小、不足以构成新版权，2018年和解后出版方承诺不再主张权利，核心部分在美国可视为公版；但改编层与各国情况仍有不确定性，本站谨慎按受保护歌曲的方式处理，只给大意与外链，不刊全文。",
    "key_line_original": "We shall overcome some day",
    "key_line_zh": "我们终有一天会克服一切。",
    "listening_note_zh": "听现场的合唱感与贝兹领唱的克制：这不是独唱炫技，而是带一群人一起唱的歌。 1967年米兰现场版，民权颂歌唱到欧洲；中文内容复用1963年伯明翰现场版条目，可对照两种场合的重量。",
    "sources": [
      "https://www.smithsonianmag.com/smart-news/copyright-struck-down-we-shall-overcome-180964865/",
      "https://cspd.law.duke.edu/publicdomainday/shrinking/",
      "https://www.african-american-civil-rights.org/we-shall-overcome/",
      "https://en.wikipedia.org/wiki/Joan_Baez_in_Concert,_Part_2"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "我们终将克服，终有一天会克服；内心深处我确信，我们终有一天会克服。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "我们将手牵手同行，终有一天；内心深处我确信，我们终有一天会克服。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "我们将和平地生活，终有一天；内心深处我确信，我们终有一天会克服。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "我们都将获得自由，终有一天；内心深处我确信，我们终有一天会克服。"
      },
      {
        "label_zh": "第五节",
        "meaning_zh": "我们不害怕——不是将来，就是今天；内心深处我确信，我们终有一天会克服。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/us/album/battle-hymn-of-the-republic/712154726?i=712154836",
      "provider": "Apple Music",
      "version": "Joan Baez 1963 现场专辑版",
      "notes": "未找到可信的 Shazam/Musixmatch/Genius 单曲歌词页，故诚实标注为 Apple Music 本专辑页兜底，请在专辑内点开《We Shall Overcome》查看歌词。注：本曲核心词曲在美国经2017年判决与2018年和解后已可视为公版，但改编层仍有不确定性，本站仍以外链方式提供全文。专辑原署名为 Guy Carawan、Lee Hamilton、Zilphia Horton、Pete Seeger，其中 Hamilton 一般认为应为 Frank Hamilton。"
    }
  },
  "joan-baez-in-italy::Dona Dona": {
    "album": "Joan Baez In Italy",
    "album_year": 1969,
    "title": "Dona Dona",
    "category": "C",
    "songwriters": [
      "Sholom Secunda",
      "Aaron Zeitlin",
      "Arthur Kevess",
      "Teddi Schwartz"
    ],
    "language": "en",
    "theme_zh": "被绑上车送往集市的小牛仰望自由飞翔的燕子，农夫却责备它为何没有翅膀。",
    "interpretation_zh": "此歌源于1940至1941年纽约意第绪语音乐剧，原题与小牛有关，曲作者Sholom Secunda、原词Aaron Zeitlin，1950年代由Arthur Kevess与Teddi Schwartz译成英文，贝兹1960年的演唱使它广为人知。小牛与燕子的对照常被读作受迫害者与自由者的寓言，也有人联系到大屠杀背景，但这种解读的程度学界并无一致结论，宜作为听众的联想而非定论。农夫的责备最残酷：他把受害者的无力说成它自己的过错。副歌里风笑个不停，自然的漠然与人的残忍叠在一起。",
    "key_line_original": "whoever treasures freedom",
    "key_line_zh": "凡是珍视自由的人。",
    "listening_note_zh": "听副歌的“Donna”重复，像风声，也像无法回答的叹息。 封面拼作“Dona Dona”，即《Donna Donna》；1967年米兰现场，牛犊与燕子的寓言依旧刺痛。中文内容复用1960年首专条目。",
    "sources": [
      "https://music.apple.com/za/song/donna-donna/712143035",
      "https://www.letras.com/baez-joan/357979/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "一辆开往集市的车上，绑着一头眼神哀伤的小牛；它头顶上方，一只燕子迅捷地划过天空。被束缚者与自由者同框出现，命运的对照在开场便已确立，听众立刻明白小牛将去向何处。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "风放声大笑，笑得竭尽全力，整日不停、半个夏夜不休，随后是反复的“Donna”吟唱。自然并不为小牛悲伤，这种漠然的笑声反衬出弱者的孤单，也让副歌像一句没有答案的叹息。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "农夫呵斥小牛不要抱怨，反问是谁让它生而为牛，又问它为何不像骄傲自由的燕子那样长出翅膀飞翔。这番话把责任推给受害者，暴露了强者对弱者处境的冷漠与傲慢。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "结尾点明寓意：牛犊很容易被绑缚、被宰杀，至死也不知缘由；而凡是珍视自由的人，便像燕子一样学会了飞翔。自由在这里不是天赋，而是一种需要学习与争取的能力。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，琼·贝兹版）",
      "url": "https://music.apple.com/za/song/donna-donna/712143035",
      "provider": "Apple Music",
      "version": "Joan Baez",
      "language": "en",
      "notes": "已打开验证：页面标题为 Donna Donna by Joan Baez，标注 Song with Lyrics，1960年，时长3:12；歌词正文在Apple Music应用内显示。另有Letras琼版歌词页可作对照：https://www.letras.com/baez-joan/357979/（已验证标题、演唱者与完整歌词）。"
    }
  },
  "joan-baez-in-italy::C'Era Un Ragazzo Che Come Me Amava I Beatles E I Rolling Stones": {
    "album": "Joan Baez In Italy",
    "album_year": 1969,
    "title": "C'Era Un Ragazzo Che Come Me Amava I Beatles E I Rolling Stones",
    "category": "C",
    "songwriters": [
      "Franco Migliacci",
      "Mauro Lusini"
    ],
    "language": "it",
    "theme_zh": "一个和我一样爱披头士与滚石乐队的美国青年，被征召去越南打仗，最终死在异乡。",
    "interpretation_zh": "这首意大利语反战歌由毛罗·卢西尼作曲、弗兰科·米利亚奇填词，1966年由詹尼·莫兰迪唱红，曾遭遇意大利广播的审查压力。故事的锋利之处在于对照：青年走遍世界，唱着《Help!》《Yesterday》，高喊自由万岁；一封征召信却让他把吉他送人，回到美国，被命令去越南向越共开枪。长发剪了，吉他换成只会发出同一种声响的武器，朋友与歌迷都没了，最后胸前没有心脏，只有两三枚勋章。贝兹用意大利语唱它，是向意大利听众致意，也是把美国的越南战争直接唱给欧洲人听。",
    "key_line_original": "Cantava: viva la libertà",
    "key_line_zh": "他曾唱着：自由万岁。",
    "listening_note_zh": "本专辑主要录于1967年米兰Teatro Lirico现场、独唱加一把吉他；这首意大利语歌则录于1967年6月2日的维也纳。贝兹以一把吉他和略带口音的意大利语演唱，质朴反而让故事更像亲耳听来的讲述。",
    "sources": [
      "https://www.shazam.com/song/1287179355/cera-un-ragazzo-che-come-me-amava-i-beatles-e-i-rolling-stones-live",
      "https://www.treccani.it/magazine/lingua_italiana/speciali/Ritratti/Speciale_Canzoni64.html"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段：爱摇滚的青年",
        "meaning_zh": "曾有一个和我一样的青年，爱披头士与滚石乐队；他来自美国，走遍世界，不算英俊，却因歌唱而总有许多姑娘相伴。"
      },
      {
        "label_zh": "第二段：他唱的歌与自由",
        "meaning_zh": "他唱《Help!》《Ticket to Ride》《Lady Jane》和《Yesterday》，也唱“自由万岁”——音乐就是他的生活方式。"
      },
      {
        "label_zh": "第三段：一封征召信",
        "meaning_zh": "他收到一封信，把吉他送给了我，被召回美国；副歌随即响起：停下滚石，停下披头士，他们叫我去越南开枪。"
      },
      {
        "label_zh": "副歌：枪声代替歌声",
        "meaning_zh": "反复的拟声词模仿机枪扫射，曾经的旋律被单调的枪声取代，这是全歌最刺耳也最有力的设计。"
      },
      {
        "label_zh": "第四段：战争中的他",
        "meaning_zh": "他最终在越南打仗，不再留长发，不再弹吉他，手中的“乐器”只会发出同一种声响；他没有朋友和歌迷，只看见人们倒下。"
      },
      {
        "label_zh": "结尾：勋章代替心脏",
        "meaning_zh": "他再也回不了故乡，已死在越南；副歌最后说，他胸膛里不再有心脏，只有两三枚勋章。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整意大利语歌词（外部链接）",
      "url": "https://www.shazam.com/song/1287179355/cera-un-ragazzo-che-come-me-amava-i-beatles-e-i-rolling-stones-live",
      "provider": "Shazam",
      "version": "Claudio Baglioni 与 Gianni Morandi 现场版（原唱者 Morandi 参与，非 Joan Baez 版）",
      "notes": "意大利语完整歌词页，署名 Franco Migliacci、Mauro Lusini；贝兹所唱为同一意大利语文本，个别词句可能略有出入。"
    }
  },
  "from-every-stage::Ain't Gonna Let Nobody Turn Me 'Round": {
    "album": "From Every Stage",
    "album_year": 1976,
    "category": "D",
    "full_translation": null,
    "interpretation_zh": "这首歌源于黑人灵歌，1962年前后被民权运动改造成自由歌曲，歌词本来就设计成可以不断换上新的对手。贝兹1975年的现场版正是这样做的：她把矛头依次指向当时的美国政府（福特政府）、核武器的先发制人政策、刚在印度实行紧急状态的英迪拉·甘地，以及国务卿基辛格。于是十多年前的民权口号被接到了越战刚结束、冷战仍在继续的当下。副歌里“一直走、一直说”的意象既是游行队伍的脚步，也是非暴力运动的方法本身：不回头、不停步，用持续的行动去建设一个全新的世界。",
    "key_line_original": "Gonna build a brand new world",
    "key_line_zh": "我要去建设一个全新的世界",
    "language": "en",
    "listening_note_zh": "这是专辑的开场曲，录于1975年夏季巡演，贝兹一人抱着吉他清唱般地领唱。她点名时事人物时语气辛辣，台下不时有笑声和掌声；AllMusic的评论甚至说，时隔多年再听，开场这股对福特政府的怒气依然令人吃惊。听时可留意最后一遍副歌把“走、说”换成了“唱、摇摆”，抗议在结尾变成了庆祝。",
    "lyrics_link": {
      "label": "Joan Baez 版完整英文歌词（外部链接）",
      "notes": "该页标注歌词由 LyricFind 授权提供，内容与本专辑现场版的段落顺序一致；页面上的自动解读误称“尼克松政府”，1975年录音时在任的实为福特政府，请勿采信该解读。专辑曲目表将此曲署为 Traditional（传统歌曲）。",
      "provider": "SonicHits",
      "url": "https://sonichits.com/video/Joan_Baez/Ain't_Gonna_Let_Nobody_Turn_Me_Around",
      "version": "Joan Baez 版（含1975年时事段落）"
    },
    "songwriters": [
      "Traditional"
    ],
    "sources": [
      "https://en.wikipedia.org/wiki/From_Every_Stage",
      "https://en.wikipedia.org/wiki/Ain't_Gonna_Let_Nobody_Turn_Me_'Round",
      "https://www.allmusic.com/album/mw0000318267",
      "https://sonichits.com/video/Joan_Baez/Ain't_Gonna_Let_Nobody_Turn_Me_Around"
    ],
    "theme_zh": "民权运动的进行曲被改写成1975年的时事抗议：谁也不能让我掉头，要一直走下去，建设一个新世界。",
    "title": "Ain't Gonna Let Nobody Turn Me 'Round",
    "verse_sections": [
      {
        "label_zh": "开篇宣言",
        "meaning_zh": "歌手先立下总的誓言：没有任何人能让她掉头。她要一直走下去、一直说下去，去建设一个全新的世界——这是全歌反复回到的副歌。"
      },
      {
        "label_zh": "不让政府让我掉头",
        "meaning_zh": "第一个被点名的是“政府”（the administration）。1975年录音时在任的是福特政府，贝兹把民权歌曲的矛头从地方当局转向上了联邦权力本身。"
      },
      {
        "label_zh": "不让先发制人政策让我掉头",
        "meaning_zh": "接着她拒绝的是核武器的“先发制人”政策——即主张可以先于对手使用核武器的战略。抗议的对象从具体的人扩大到一种军事思维。"
      },
      {
        "label_zh": "不让英迪拉·甘地让我掉头",
        "meaning_zh": "1975年6月，印度总理英迪拉·甘地宣布全国紧急状态、逮捕反对派。贝兹唱到她时还插了一句俏皮话，调侃她怎么会叫这个名字（甘地），台下随之发笑。"
      },
      {
        "label_zh": "不让基辛格让我掉头",
        "meaning_zh": "最后被点名的是国务卿亨利·基辛格，贝兹在歌中直斥他为“杀手”，指向他在越南、柬埔寨与智利等地政策中扮演的角色。这是全歌情绪最烈的一段。"
      },
      {
        "label_zh": "结尾：唱着走下去",
        "meaning_zh": "歌曲回到最初的宣言，但副歌的动作换成了唱歌与摇摆。抗议没有以愤怒收尾，而是以一种近乎欢庆的坚持结束：新世界要靠走、靠说，也靠唱来建成。"
      }
    ]
  },
  "from-every-stage::Blessed Are...": {
    "album": "From Every Stage",
    "album_year": 1976,
    "title": "Blessed Are...",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "借《圣经》“有福了”的句式，为单程旅行者、夜行者、淋雨者与失去孩子的亲人祝福。",
    "interpretation_zh": "这是贝兹为专辑写的标题曲，也是她作为词曲作者日渐成熟的标志。歌名呼应登山宝训的“有福了”，被祝福的却不是成功者，而是拿着单程票走在单行道上的人、在上帝影子下睡去的午夜骑手、望着雨水想起痛苦的徒步者，以及早逝年轻人的血亲。雨、风、雪山野鹿与撞向天堂之墙的鸟提醒听者：降临到一人身上的，终将降临到所有人。结尾她请人收留哭泣的父母，让眼泪得到安抚。祝福在这里不是奖赏，而是陪伴受苦者的姿态。",
    "key_line_original": "what comes to one must come to us all",
    "key_line_zh": "降临到一人身上的，终将降临到我们所有人身上。",
    "listening_note_zh": "听她如何把一串“有福了”唱得平静而不布道，乡村乐队的托举让祝福像行进中的队伍。 1975年夏巡演现场版，专辑上半部一人一琴；中文内容复用1971年录音室版条目。",
    "sources": [
      "https://en.wikipedia.org/wiki/Blessed_Are...",
      "https://en.debaser.it/joan-baez/blessed-are/review",
      "https://www.allmusic.com/album/blessed-are-mw0000119269"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "她先祝福单程票的持有者与午夜骑手：前者在无法回头的路上前行，后者在上帝的影子下安睡。人生被写成一条只能向前走的路，信仰是夜里的遮蔽。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "祝福转向淋雨的徒步者与早逝者的亲人。前者亲身尝过痛苦、思索报应，后者来不及陪年轻人走完尘世。受苦本身被郑重看见，不被解释掉。"
      },
      {
        "label_zh": "中间段",
        "meaning_zh": "雨会来、风会吹，野鹿倒在山雪里，鸟儿撞向天堂的墙。自然意象把个人命运放大：没有人能独善其身，苦难与死亡是共同的处境，祝福因此先落在最容易被忽略的人身上。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "她说你我也在这条单行道上，路的另一边是喜乐与希望之水深流的金色山谷。若遇见为亡子哭泣的父母，请收留他们，因为他们的眼泪也是有福的。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整歌词外链（Apple Music 专辑页，兜底）",
      "url": "https://music.apple.com/ca/album/blessed-are-bonus-track-version/712163211",
      "provider": "Apple Music",
      "version": "Joan Baez 专辑版",
      "language": "en",
      "notes": "未找到可信的单曲歌词页（官方/Shazam/Apple单曲/Musixmatch/Genius），故诚实标注为专辑页兜底，请在专辑内点开本曲查看歌词。"
    }
  },
  "from-every-stage::Suzanne": {
    "album": "From Every Stage",
    "album_year": 1976,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "这是伦纳德·科恩最著名的歌之一，最初是1966年发表的诗，后来才谱成歌。原型是蒙特利尔的舞者苏珊·韦达尔，她住在圣劳伦斯河边，常请科恩喝茶、吃橙子，两人沿着港口散步；科恩说他们之间从未有过肉体关系，亲密只存在于想象。歌里因此有一种奇特的张力：苏珊既是真实的女人，又像引路的圣母；中间一段又转向耶稣，把他写成在水上行走的水手。三段最后都落到同一种领悟——你被对方以心灵触碰，于是愿意闭着眼睛跟她走。",
    "key_line_original": "she's touched your perfect body with her mind",
    "key_line_zh": "她已用她的心灵，触碰了你完美的身体",
    "language": "en",
    "listening_note_zh": "1975年现场版收在专辑上半部，贝兹一人一吉他演唱。科恩原唱的低沉呢喃到了她这里变成清亮而绵长的高音，诗的意象因此更像圣歌。留意她唱到耶稣一段时放慢的速度，以及每段结尾“与她同行、盲目地同行”时声音的收束。",
    "lyrics_link": {
      "label": "Joan Baez 版完整英文歌词（外部链接）",
      "notes": "Shazam 此页为贝兹较早的录音室版本（页面标注1971年），歌词与1975年现场版基本相同，个别措辞略有出入。",
      "provider": "Shazam",
      "url": "https://www.shazam.com/id-id/song/712071079/suzanne",
      "version": "Joan Baez 版（非本专辑现场版）"
    },
    "songwriters": [
      "Leonard Cohen"
    ],
    "sources": [
      "https://en.wikipedia.org/wiki/From_Every_Stage",
      "https://en.wikipedia.org/wiki/Suzanne_(Leonard_Cohen_song)",
      "https://americansongwriter.com/behind-the-song-suzanne/",
      "https://www.shazam.com/id-id/song/712071079/suzanne"
    ],
    "theme_zh": "苏珊带你去河边：一段介于爱情、信仰与顿悟之间的相遇，圣与俗在同一首歌里交汇。",
    "title": "Suzanne",
    "verse_sections": [
      {
        "label_zh": "第一段：河边的苏珊",
        "meaning_zh": "苏珊带你到她河边的住处，看船只经过，仿佛可以整夜待下去。她有点“疯”，却正因如此你想留在那里；她用来自中国的茶和橙子招待你。"
      },
      {
        "label_zh": "第一段副歌：让河流来回答",
        "meaning_zh": "当你正想告诉她自己无爱可给，她却让你与她同频，让河流替她回答：你一直是她的爱人。于是你愿意与她同行，哪怕闭着眼睛，也相信她。"
      },
      {
        "label_zh": "第二段：作为水手的耶稣",
        "meaning_zh": "画面转到耶稣：他是走在水面上的水手，在孤独的木塔上久久瞭望，直到确信只有溺水的人才能看见他。他说众人都要做水手，直到大海使人自由。"
      },
      {
        "label_zh": "第二段副歌：破碎的救主",
        "meaning_zh": "但耶稣自己早在天开之前就已破碎，被遗弃得近乎凡人，如石头般沉入人的智慧之下。即便如此，你仍愿意与他同行、信任他，因为他以心灵触碰过你。"
      },
      {
        "label_zh": "第三段：牵手走向河流",
        "meaning_zh": "苏珊再次出现，牵着你的手走向河边。她穿着救世军柜台买来的破衣与羽毛，阳光如蜜洒在港口的圣母像上；她教你在哪里寻找——在垃圾与花丛之间。"
      },
      {
        "label_zh": "结尾：海藻中的英雄",
        "meaning_zh": "在海藻里有英雄，清晨有孩子，他们为爱探出身子，并将永远如此探身，而苏珊举着镜子。歌在同样的副歌中结束：你知道你会信任她。"
      }
    ]
  },
  "from-every-stage::Love Song to a Stranger, Part Two": {
    "album": "From Every Stage",
    "album_year": 1976,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "1972年《Come from the Shadows》里的《Love Song to a Stranger》写的是与一个陌生人共度两天的温柔与克制，她说不要谈永恒，只谈互相拯救的陌生人。这个“第二部”完全换了姿态：叙述者独自坐在法兰克福的雪夜里，喝着德国最好的酒，一一数起过去的男人——高大的爱尔兰人、想当修士的少年、田纳西山里的浪子，还有第一部里那个在镜前挑玫瑰的波士顿青年。每一位她都曾经想嫁，最后却都没有嫁。浪漫的回忆被一句粗口式的自嘲收尾：这不是忏悔，而是一个女人对自己情史的清醒盘点。",
    "key_line_original": "love is a pain in the ass",
    "key_line_zh": "爱情真是个让人头疼的麻烦",
    "language": "en",
    "listening_note_zh": "1975年现场版在专辑上半部，贝兹自弹自唱。她唱这首歌时带着明显的戏谑，数到每一位“想嫁的人”时台下常有笑声；最后一句粗口落下时，笑声最响。与第一部的深情相比，现场的她更像在讲一个自嘲的故事。",
    "lyrics_link": {
      "label": "Joan Baez 版完整英文歌词（外部链接）",
      "notes": "未找到 Shazam、Musixmatch、Genius 等授权平台的 Part Two 歌词页（Shazam 只有1972年的第一部）；此页为长期存在的歌词站，文本经与多个来源核对一致，但页面未标注授权信息，个别拼写有误（如 into 误作 ino）。",
      "provider": "Lyrics On Demand",
      "url": "https://www.lyricsondemand.com/j/joanbaezlyrics/lovesongtoastrangerpart2lyrics.html",
      "version": "Joan Baez 版（Part 2）"
    },
    "songwriters": [
      "Joan Baez"
    ],
    "sources": [
      "https://en.wikipedia.org/wiki/From_Every_Stage",
      "https://en.wikipedia.org/wiki/Come_from_the_Shadows",
      "https://www.lyricsondemand.com/j/joanbaezlyrics/lovesongtoastrangerpart2lyrics.html",
      "https://www.shazam.com/song/1444154317/love-song-to-a-stranger"
    ],
    "theme_zh": "续篇不再写一次邂逅的温柔，而是回望一串曾经想嫁的人，最后自嘲：爱情真是个麻烦。",
    "title": "Love Song to a Stranger, Part Two",
    "verse_sections": [
      {
        "label_zh": "开篇：法兰克福的雪夜",
        "meaning_zh": "有人送来一篮漂亮的水果和两只玻璃洗指碗，沙发是金色的花纹，酒是德国最好的。叙述者的思绪飘进冰封的夜晚，法兰克福被雪覆盖，回忆乘着寒风去往向往之地。"
      },
      {
        "label_zh": "回忆一：爱尔兰玫瑰",
        "meaning_zh": "她想起那个高大黝黑的“爱尔兰玫瑰”，曾在她的豪华轿车里抱着她，在酒红色被子与丝绸床单间与她同眠——至少在她记忆里是这样。他的脸如上帝雕刻，话语温柔得像爱尔兰的雾，她曾想嫁给他。"
      },
      {
        "label_zh": "回忆二：修道院少年",
        "meaning_zh": "接着是修道院里想当修士的少年，却带着花和酒来到她房间，两人一起快乐地喝醉。他笑起来像银铃，眼睛是紫翠玉般的蓝，跳太极的姿态如鹿一般优雅——她也曾想嫁给他。"
      },
      {
        "label_zh": "回忆三：田纳西浪子",
        "meaning_zh": "还有田纳西山里那个“狗儿子”，总说她还年轻，用纯正的南方口音抚平她眼角的细纹，说她就是命中注定的那个人。他喝酒、骂人、自己写歌，四处漂泊；两人纠缠了一年多，她却没法嫁他，只好在路上“同居”。"
      },
      {
        "label_zh": "回忆四：波士顿青年",
        "meaning_zh": "最后是波士顿那个黑眼睛的美男子，两天相处从不嫌长。他曾站在镜前挑一朵玫瑰——这正是1972年第一部里写过的场景。她说：我已经为他写过一首歌了。"
      },
      {
        "label_zh": "结尾：自嘲的结论",
        "meaning_zh": "回到当下，她坐在水果篮与洗指碗旁，喝完了那瓶德国最好的酒，总结对往事的回想，得出结论：爱情真是个让人头疼的麻烦。"
      }
    ]
  },
  "from-every-stage::I Shall Be Released": {
    "album": "From Every Stage",
    "album_year": 1976,
    "title": "I Shall Be Released",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "囚徒望见自西向东的光，相信“就在这一两天，我将被释放”——专辑标题即取自此歌副歌。",
    "interpretation_zh": "这是1967年“地下室录音带”时期的歌，贝兹录制时迪伦尚未正式发行，The Band同年在《Music from Big Pink》发表了他们的版本。歌中的囚禁既是字面也是处境：人人需要保护、人人终将跌倒、有人高喊被陷害。贝兹叠加了福音式和声，自己与自己合唱，让释放的盼望听起来像一群人的祷告；她后来在伍德斯托克也唱了这首歌。",
    "key_line_original": "any day now, I shall be released",
    "key_line_zh": "就在这一两天，我将被释放。",
    "listening_note_zh": "听叠录的和声如何把独唱变成合唱；副歌的“any day now”是全碟的题眼。 1975年现场版，迪伦的释放之歌唱得轻盈；中文内容复用1968年《Any Day Now》条目。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/i-shall-be-released/",
      "https://bestclassicbands.com/joan-baez-any-day-now-review-dylan-1-31-22/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节与副歌",
        "meaning_zh": "人们说一切都能被替代，却不是所有距离都近；叙述者记得每一个把他送到这里的人的脸。他看见自己的光自西向东照来，相信就在这一两天，他将被释放。"
      },
      {
        "label_zh": "第二节与副歌",
        "meaning_zh": "人们说人人需要保护、人人终将跌倒；他却发誓看见自己的倒影，在高墙之上的某处。副歌再起，释放的盼望越过墙头，照向墙外。"
      },
      {
        "label_zh": "第三节与副歌",
        "meaning_zh": "孤独人群中站在他身旁的人发誓自己无辜，整天高喊自己被陷害。叙述者不评判，只再次望见那道光，把个人的冤屈汇入共同的等待。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/i-shall-be-released/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已逐一打开验证；贝兹演唱的词句与官方文本可能有个别出入，上站时应标注为迪伦官方歌词页，而非贝兹版逐字歌词。"
    }
  },
  "from-every-stage::Blowin' in the Wind": {
    "album": "From Every Stage",
    "album_year": 1976,
    "title": "Blowin' in the Wind",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "一连串关于自由、战争与冷漠的提问，答案仿佛就在风中飘荡。",
    "interpretation_zh": "迪伦1962年写下这首歌时年仅二十一岁。它不给结论，只把问题一个个抛向听众：一个人要走多少路才算成人，炮弹要飞多少次才会被永远禁止，人们要装作看不见多久。所谓答案在风中，既可以理解为答案无处不在、显而易见，也可以理解为它飘忽难握、至今未被抓住。正是这种开放性，让它成为1960年代民权与反战运动的共同语言，也让每一代听众都觉得这些问题是在问自己。",
    "key_line_original": "The answer is blowin' in the wind",
    "key_line_zh": "答案就在风中飘荡。",
    "listening_note_zh": "1967年米兰Teatro Lirico现场、独唱加一把吉他：贝兹不煽情、不喊口号，以平稳清澈的歌声逐句发问，意大利听众面前的这首美国抗议歌，因而更像一场跨越国界的良心诘问。 1975年现场版后来被收入电影《阿甘正传》原声；与1967年米兰版同歌，中文内容复用本批新写的条目，可对照两个年代的唱法。",
    "sources": [
      "https://www.bobdylan.com/songs/blowin-wind/"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段：成人、和平与炮火",
        "meaning_zh": "从一个人走过的路、白鸽飞越的海，问到炮弹何时被永远禁止，问题由成长扩展到战争；副歌说答案在风中。"
      },
      {
        "label_zh": "第二段：自由与装作看不见",
        "meaning_zh": "山能存在多少年才被冲入海，有些人要存在多少年才被允许自由，人又能多少次转过头假装没看见。"
      },
      {
        "label_zh": "第三段：抬头、倾听与死亡",
        "meaning_zh": "人要多少次抬头才能看见天空，要有几双耳朵才能听见哭声，又要死多少人，才明白死者已经太多。"
      },
      {
        "label_zh": "副歌：答案在风中",
        "meaning_zh": "每段之后重复的副歌不提供具体方案，而是把责任交还给听众：答案也许就在身边，只是没人愿意抓住。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（外部链接）",
      "url": "https://www.bobdylan.com/songs/blowin-wind/",
      "provider": "Bob Dylan 官方网站",
      "version": "Bob Dylan 原作者版官方歌词页",
      "notes": "迪伦官网刊载的权威文本，页脚标注1962年版权；贝兹现场演唱的段落顺序可能与官网文本略有出入。"
    }
  },
  "from-every-stage::Stewball": {
    "album": "From Every Stage",
    "album_year": 1976,
    "title": "Stewball",
    "category": "D",
    "songwriters": [
      "Traditional",
      "Ralph Rinzler",
      "Bob Yellin",
      "John Herald"
    ],
    "language": "en",
    "theme_zh": "赛马叙事歌：不被看好的马赢下比赛，赌徒追悔莫及",
    "interpretation_zh": "Stewball源于18世纪英国赛马Skewball的叙事歌传统，美国版本经Woody Guthrie、Greenbriar Boys等流传，专辑署名Greenbriar Boys成员，现代编配权利未清，故按受保护处理。贝兹版视角与Peter, Paul and Mary版不同：叙述者更像亲自骑过这匹马、劝赌徒下注的人。歌曲表面写赛马与赌博，内里是对忠诚、眼光与错失机会的民间式感叹。",
    "key_line_original": "But you never will lose, boys, on my noble Stewball",
    "key_line_zh": "但小伙子们，押在我高贵的Stewball身上，你们绝不会输",
    "listening_note_zh": "听她如何用明快的节奏讲故事；后段转调时，比赛结果与灰母马的命运同时揭晓，情绪由兴奋转为惋惜。 1975年现场版把赛马叙事歌唱得更具戏剧性；中文内容复用1964年版条目，该条目因版权层不确定未设歌词外链。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joan_Baez/5",
      "https://en.wikipedia.org/wiki/Stewball"
    ],
    "verse_sections": [
      {
        "label_zh": "第一段",
        "meaning_zh": "歌者介绍Stewball：一匹抬头挺胸的好马，额前鬃毛细如丝线，银色与金色的装具显示它非同寻常，鞍具的价值更难以估量。"
      },
      {
        "label_zh": "第二段",
        "meaning_zh": "她说自己曾骑它走遍英格兰与西班牙，从未输过、总是获胜，于是劝各地的赌徒不要把钱押在那匹小灰母马身上。"
      },
      {
        "label_zh": "第三段",
        "meaning_zh": "她预言灰母马很可能失蹄跌倒，而押Stewball的人不会输。重复的劝告像赛场边老手的耳语，带着十足把握。"
      },
      {
        "label_zh": "中段",
        "meaning_zh": "赛场挤满人群，投注却一边倒地压在灰母马身上。猫头鹰鸣叫、斑鸠哀鸣，远离家乡的穷小子意识到自己押错了对象。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "比赛过半，灰母马果然跌倒，Stewball昂首走在所有马前面。灰母马虽有一颗金子般的心，却倒在内场，只剩故事被人传唱。"
      }
    ],
    "full_translation": null,
    "lyrics_link": null
  },
  "from-every-stage::Natalya": {
    "album": "From Every Stage",
    "album_year": 1976,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "娜塔莉亚·戈尔巴涅夫斯卡娅是苏联诗人与人权活动者，1968年参加红场抗议苏军入侵捷克斯洛伐克，又创办地下刊物记录侵犯人权事件，1970年被以“精神不正常”为由关进精神病院，1972年才获释。歌词由伊朗裔歌手舒莎·古皮等人写成，把她称作“织字的人”，一连串问题无人回答：大地在哪里、天空在哪里、朋友在哪里、那个再也见不到的孩子在哪里。最刺痛人的是结尾——歌手明知这首歌她永远听不见，还是要唱。贝兹在现场介绍这首歌时说，正因为有她这样的人，我们才能活着走在大地上。",
    "key_line_original": "I know this song you'll never hear",
    "key_line_zh": "我知道，这首歌你永远不会听见",
    "language": "en",
    "listening_note_zh": "1975年现场版在专辑上半部，贝兹一人一吉他，唱得极慢、极轻，与开场曲的辛辣形成对照。曲名在不同版本中拼作 Natalya 或 Natalia（本专辑再版多作 Natalia），指的是同一首歌、同一位诗人；歌词中她的姓拼作 Gorbanevskaja。1975年她刚获准移居巴黎，歌唱时她人已在西方，但歌里的处境仍是她被关押的岁月。",
    "lyrics_link": {
      "label": "Joan Baez 版完整英文歌词（外部链接）",
      "notes": "该页标注歌词由 LyricFind 授权提供；曲名拼作 Natalia，歌词中姓氏拼作 Gorbanevskaja，均为当时常见的转写方式。",
      "provider": "SonicHits",
      "url": "https://sonichits.com/video/Joan_Baez/Natalia_(Live)",
      "version": "Joan Baez 现场版（页题作 Natalia）"
    },
    "songwriters": [
      "Roy Apps",
      "G.T. Moore",
      "Shusha Guppy"
    ],
    "sources": [
      "https://en.wikipedia.org/wiki/From_Every_Stage",
      "https://en.wikipedia.org/wiki/Natalya_Gorbanevskaya",
      "https://www.poetryfoundation.org/poets/natalya-gorbanevskaya",
      "https://sonichits.com/video/Joan_Baez/Natalia_(Live)"
    ],
    "theme_zh": "献给被关进苏联精神病院的诗人娜塔莉亚·戈尔巴涅夫斯卡娅：一封明知对方听不见的信。",
    "title": "Natalya",
    "verse_sections": [
      {
        "label_zh": "第一段：织字的人",
        "meaning_zh": "歌手呼唤她为“织字的人”——以文字为业的诗人，却独自活在恐惧与悲伤中。她问：能让你自由的词语在哪里？也许在明天。"
      },
      {
        "label_zh": "第一段续：大地与光在哪里",
        "meaning_zh": "问题继续：大地在哪里，天空在哪里，你渴望的光在哪里？你如今身在何处，还有什么希望？每段最后都呼唤她的全名，像在点名确认她还在。"
      },
      {
        "label_zh": "第二段：病房之内",
        "meaning_zh": "画面进入精神病院的病房：赤裸而残酷，生命从那些努力活下去、不肯被摧折的人身上被偷走。政治迫害被包装成医疗，歌词直指其本质。"
      },
      {
        "label_zh": "第二段续：朋友与孩子",
        "meaning_zh": "她问朋友在哪里、男人们在哪里，谁能保护你？还有那个你再也见不到的孩子在哪里？戈尔巴涅夫斯卡娅被捕时刚生下孩子不久，这一问格外沉重。"
      },
      {
        "label_zh": "第三段：永不打开的门",
        "meaning_zh": "那扇永不打开的门后还活着什么？你真如他们所说疯了，还是只是被抛弃？你还在吗，还在乎吗，还是已经永远迷失？"
      },
      {
        "label_zh": "结尾：听不见的歌",
        "meaning_zh": "歌手承认：我知道这首歌你永远不会听见。歌在两遍呼唤她全名中结束——明知传不到，还是要唱，这正是声援的意义。"
      }
    ]
  },
  "from-every-stage::The Ballad of Sacco and Vanzetti": {
    "album": "From Every Stage",
    "album_year": 1976,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "尼古拉·萨科与巴托洛梅奥·万泽蒂是意大利移民，1920年在美国被控抢劫杀人，在证据薄弱、反移民与反激进情绪高涨的氛围中被判死刑，1927年被电椅处死，后世普遍认为这是冤案。1971年意大利电影《萨科与万泽蒂》请恩尼奥·莫里康内作曲、贝兹作词并演唱，写成三部曲。现场版只取中间一部：以囚犯给父亲的信的口吻，逐项数出与他们为敌的力量——法律、警察、金钱、种族仇恨与贫穷。最后的信念是：革命不需要美元，需要想象、苦难、光明与爱；与这些相比，死亡是渺小的。",
    "key_line_original": "The crime of love and brotherhood",
    "key_line_zh": "我的罪名，是爱与兄弟情",
    "language": "en",
    "listening_note_zh": "1975年现场版在专辑上半部，贝兹一人一吉他，省去了电影原声三部曲的第一部（移民抵达新大陆）与第三部（给儿子的信），只唱核心的第二部，叙事因此更集中。莫里康内的旋律在她吉他上被简化，靠声音的起伏推进；唱到逐项控诉时，她一字一顿，如法庭陈词。",
    "lyrics_link": {
      "label": "Joan Baez 版完整英文歌词（外部链接）",
      "notes": "Shazam 此页即本专辑曲目，标注1976年1月1日由 A&M 发行；歌词为三部曲中的第二部，与现场版一致。部分地区打开时歌词区可能不显示，可改用 Apple Music 同曲目页查看。",
      "provider": "Shazam",
      "url": "https://www.shazam.com/song/1425153655/the-ballad-of-sacco-and-vanzetti-live-on-tour-1975",
      "version": "Joan Baez 1975年巡演现场版（本专辑版）"
    },
    "songwriters": [
      "Joan Baez",
      "Ennio Morricone"
    ],
    "sources": [
      "https://en.wikipedia.org/wiki/From_Every_Stage",
      "https://en.wikiquote.org/wiki/Joan_Baez",
      "https://www.shazam.com/song/1425153655/the-ballad-of-sacco-and-vanzetti-live-on-tour-1975"
    ],
    "theme_zh": "两个意大利移民无政府主义者被处死前的心声：我的罪名是爱与兄弟情，唯有沉默才是耻辱。",
    "title": "The Ballad of Sacco and Vanzetti",
    "verse_sections": [
      {
        "label_zh": "开篇：父亲，我是囚犯",
        "meaning_zh": "囚犯对父亲说：是的，我是囚犯，不要害怕说出我的罪名——我的罪是爱那些被遗弃的人，唯有沉默才是耻辱。歌词化用了万泽蒂狱中书信的口吻。"
      },
      {
        "label_zh": "控诉一：法律与警察",
        "meaning_zh": "他开始数与他们为敌的力量：这是延续了几个世纪的“技艺”，翻开历史便能看到它如何玷污一切。与我们为敌的是法律，带着它庞大的力量；警察能把一个人变成有罪或无辜。"
      },
      {
        "label_zh": "控诉二：金钱、仇恨与贫穷",
        "meaning_zh": "人们无耻的谎言总能用金子买单，与我们为敌的是金钱的力量；还有种族仇恨，以及一个简单的事实——我们贫穷。"
      },
      {
        "label_zh": "重申：罪名是爱与兄弟情",
        "meaning_zh": "他再次对父亲说：不要以我的罪名为耻，我的罪是爱与兄弟情，唯有沉默才是耻辱。与我同在的有我的爱、我的清白、工人与穷人，因此我安稳而坚强，希望属于我。"
      },
      {
        "label_zh": "信念：革命不需要美元",
        "meaning_zh": "反抗与革命不需要金钱，需要的是想象、苦难、光明与爱，以及对每一个人的关怀。你从不偷窃、从不杀人，你是希望与生命的一部分。"
      },
      {
        "label_zh": "结尾：死亡是渺小的",
        "meaning_zh": "革命从一个人传到另一个人、从一颗心传到另一颗心；仰望星空，他感到我们都是生命的孩子。与这一切相比，死亡是渺小的。"
      }
    ]
  },
  "from-every-stage::Joe Hill": {
    "album": "From Every Stage",
    "album_year": 1976,
    "title": "Joe Hill",
    "category": "C",
    "songwriters": [
      "Alfred Hayes",
      "Earl Robinson"
    ],
    "language": "en",
    "theme_zh": "梦中见到已被处死的工会组织者乔·希尔，他说自己从未死去——只要工人在罢工与组织，他就在那里。",
    "interpretation_zh": "乔·希尔是瑞典裔美国工会组织者与歌曲作者，1915年在犹他州以谋杀罪被枪决，工会圈普遍认为他是被陷害的。阿尔弗雷德·海斯写下诗作《昨夜我梦见乔·希尔》，厄尔·罗宾逊1936年为之谱曲（1938年登记版权），保罗·罗伯逊唱遍世界。贝兹1969年在伍德斯托克演唱此歌，此时丈夫正因拒服兵役入狱，歌中“枪杀杀不死一个人”的信念与她的处境彼此呼应。她唱得像圣歌：梦境不是逃避，而是把死者请回来给生者壮胆。",
    "key_line_original": "I never died, says he",
    "key_line_zh": "他说：我从未死去。",
    "listening_note_zh": "听贝兹如何用近乎咏叹的长音处理每节末尾的重复句，让对话感变成宣言。 1975年现场版，劳工歌手的幽灵再次走上舞台；中文内容复用1970年版条目。",
    "sources": [
      "https://en.wikipedia.org/wiki/Joe_Hill_(song)",
      "https://www.songofamerica.net/song/joe-hill",
      "http://www.historylink.org/File/2029"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "叙述者梦见乔·希尔活生生站在面前，惊讶地说你已死了十年；乔·希尔回答：我从未死去。梦境与现实的界线被一句话打破。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "他提起盐湖城的审判：他们以谋杀罪陷害你。乔·希尔平静地否认死亡，仿佛判决从未真正生效。法庭的判决被梦境推翻。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "叙述者说铜矿老板们枪杀了你；他回答，杀死一个人需要的远不止枪炮。肉体可以被消灭，信念不能。这句话是全歌的信条。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "他站在那里微笑着说，他们忘记杀死的东西，后来继续组织工人。他的死反而成了运动的种子。组织工作成为他的复活。"
      },
      {
        "label_zh": "结尾",
        "meaning_zh": "从圣地亚哥到缅因，每座矿山与工厂里，只要工人在罢工与组织，就能找到乔·希尔；梦境首尾呼应，他仍活着。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Shazam，Joan Baez 版）",
      "url": "https://www.shazam.com/song/1425153663/joe-hill",
      "provider": "Shazam",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": ""
    }
  },
  "from-every-stage::Love Is Just a Four-Letter Word": {
    "album": "From Every Stage",
    "album_year": 1976,
    "title": "Love Is Just a Four-Letter Word",
    "category": "C",
    "songwriters": [
      "Bob Dylan"
    ],
    "language": "en",
    "theme_zh": "叙述者辗转多年才明白：所谓“爱不过是个四字母词”，陷阱原来都是自己设下的。",
    "interpretation_zh": "迪伦约在1965年写下此歌，自己从未正式发行、也未公开演唱；1965年纪录片《Dont Look Back》里，贝兹在酒店房间哼唱未完成的片段，说他写完她就录。三年后她真的录了，还发行单曲登上Hot 100第86位。这首歌几乎只靠贝兹活在世上，因此听来格外像两人的私语：她唱的既是迪伦的词，也是她守了多年的约定。",
    "key_line_original": "traps are only set by me",
    "key_line_zh": "陷阱原来都是我自己设下的。",
    "listening_note_zh": "电西塔琴再现，编配在乡村与流行之间；听她如何用宽广音域撑起每节末尾的长句。 1975年现场版有乐队伴奏，迪伦未曾正式发行的歌经她继续流传；中文内容复用1968年版条目。",
    "sources": [
      "https://en.wikipedia.org/wiki/Any_Day_Now_(Joan_Baez_album)",
      "https://www.bobdylan.com/songs/love-is-just-a-four-letter-word/",
      "https://en.wikipedia.org/wiki/Love_Is_Just_a_Four-Letter_Word"
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "仿佛就在昨天，叙述者在吉普赛咖啡馆把心落在身后；朋友的朋友膝上抱着孩子，却谈着最自由的生活，眼里没有苦难。他第一次从她那里听见：爱不过是个四字母词。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "破晓时分，临街橱窗外猫叫不停，他闭口不言，因为经验浅薄、无话可说；她与孩子的父亲说话，以为他没听见，他却听见她说出那句话。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他悄然告别，投入自己的游戏，在一个个无名的生命之间漂流，寻找自己的分身与彻底的消融；找不到任何门时，他以为没有比那句话更荒谬的事了。"
      },
      {
        "label_zh": "第四节",
        "meaning_zh": "他从不懂她对自己的男人说话时的意思，只能从自己出发，如今才明白：本该永恒的圣吻会化作烟雾，命运落在陌生人身上自由远行；陷阱都是自己设的。"
      },
      {
        "label_zh": "贝兹版末段（官方迪伦页未收）",
        "meaning_zh": "多年后与你并肩、时局倒转，奇怪得令人难以置信；听见“永远”之类的词，船队般的思绪涌过脑海。她无话可说，只能重复听来的那句：爱不过是个四字母词。此段见于贝兹演唱版本，迪伦官方歌词页未收录。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "迪伦官方歌词页（作者版）",
      "url": "https://www.bobdylan.com/songs/love-is-just-a-four-letter-word/",
      "provider": "bobdylan.com",
      "version": "Bob Dylan official song page",
      "language": "en",
      "notes": "迪伦官方站歌曲页（作者版歌词），已打开验证；官方文本只有四段，贝兹演唱版本另有末段（见逐段大意），上站时应注明此差异，勿标为贝兹版完整歌词。"
    }
  },
  "from-every-stage::Forever Young": {
    "album": "From Every Stage",
    "album_year": 1976,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "迪伦在1970年代初写下这首歌，想着自己的一个儿子，又不想写得太感伤；1974年的《Planet Waves》里收了快慢两个版本。它几乎没有叙事，全是祝福的排比：愿你为他人做事，也让他人为你做事；愿你搭一架通往星星的梯子，一级一级爬上去；愿你在风向转变时有坚固的根基。所谓“永远年轻”不是不老，而是心里始终有喜悦、口中始终有歌。贝兹唱它时，祝福的对象从迪伦的孩子扩大到台下所有人，也包括她自己那一代正在步入中年的听众。",
    "key_line_original": "May you stay forever young",
    "key_line_zh": "愿你永远年轻",
    "language": "en",
    "listening_note_zh": "这首歌在专辑下半部，由电声乐队伴奏，与上半部的独唱形成对照；1975年巡演时它还是新歌（迪伦1974年才发表）。贝兹的版本比迪伦的慢版更明亮，副歌的重复像全场一起许愿。留意她与乐队在每段结尾的呼应。",
    "lyrics_link": {
      "label": "Bob Dylan 原唱版完整英文歌词（外部链接）",
      "notes": "迪伦官网歌词页，标注版权为1973年 Ram's Horn Music；贝兹现场版歌词与此一致。",
      "provider": "Bob Dylan 官方网站",
      "url": "https://www.bobdylan.com/songs/forever-young/",
      "version": "Bob Dylan 原唱版（词曲作者版）"
    },
    "songwriters": [
      "Bob Dylan"
    ],
    "sources": [
      "https://en.wikipedia.org/wiki/From_Every_Stage",
      "https://www.bobdylan.com/songs/forever-young/",
      "https://faroutmagazine.co.uk/genius-bob-dylan-wrote-for-children/"
    ],
    "theme_zh": "父亲写给孩子的祝福：愿你正直、勇敢、心里常有歌，愿你永远年轻。",
    "title": "Forever Young",
    "verse_sections": [
      {
        "label_zh": "第一段：祝福与梯子",
        "meaning_zh": "愿上帝永远祝福你、守护你，愿你的愿望都实现；愿你常为他人做事，也让他人为你做事；愿你搭一架通往星星的梯子，一级一级爬上去。"
      },
      {
        "label_zh": "副歌：永远年轻",
        "meaning_zh": "每段祝福最后都归结为同一句愿望：愿你永远年轻。这句重复三遍，像祈祷的叠句。"
      },
      {
        "label_zh": "第二段：正直与勇敢",
        "meaning_zh": "愿你长大后正直而真诚，永远知道真相，看见环绕你的光；愿你永远勇敢，站得笔直而坚强。"
      },
      {
        "label_zh": "第三段：双手与根基",
        "meaning_zh": "愿你的双手永远忙碌，双脚永远轻快；当变革之风转向时，愿你有坚固的根基，不被吹倒。"
      },
      {
        "label_zh": "结尾：心中有歌",
        "meaning_zh": "愿你的心永远喜悦，愿你的歌永远被唱下去——然后再次回到那句祝福：愿你永远年轻。"
      }
    ]
  },
  "from-every-stage::Diamonds & Rust": {
    "album": "From Every Stage",
    "album_year": 1976,
    "title": "Diamonds & Rust",
    "category": "C",
    "songwriters": [
      "Joan Baez"
    ],
    "language": "en",
    "theme_zh": "一通意外的电话，把歌手带回十年前与旧情人相爱的时光。她没有控诉，只承认回忆既珍贵又会腐蚀人心。",
    "interpretation_zh": "这首歌通常被认为写给鲍勃·迪伦，但歌里不提名字，反而更像写给所有人心里那段回不去的关系。六十年代的格林尼治村、旅馆房间、袖扣这些具体细节，让往事不是抽象的“曾经”，而是能摸到的东西。贝兹唱得克制而亲近，没有把旧爱神化，也没有把自己写成受害者。“钻石”与“铁锈”放在一起，是她对记忆最诚实的判语：爱过是真的，伤痕也是真的。放在专辑开头，它为整张唱片定下基调——这一次，她要唱自己的故事。 这首歌本站已在《钻石与铁锈》专辑页完整解读，这里复用同一份中文内容，并补上1975年现场版的听法。",
    "key_line_original": "we both know what memories can bring",
    "key_line_zh": "我们都知道，回忆会带来什么",
    "listening_note_zh": "留意她唱到往事细节时几乎像说话的语气，副歌才慢慢把情绪推开。 1975年夏巡演的现场版有电声乐队伴奏，离录音室版发行不过数月，唱给台下观众时，旧情故事多了一层当众坦白的意味。",
    "sources": [
      "https://en.wikipedia.org/wiki/Diamonds_%26_Rust_(song)",
      "https://americansongwriter.com/the-meaning-behind-diamonds-and-rust-by-joan-baez-and-a-phone-call-she-received-from-bob-dylan/",
      "https://www.allmusic.com/album/diamonds-rust-mw0000653371",
      "https://en.wikipedia.org/wiki/From_Every_Stage"
    ],
    "verse_sections": [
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
    "full_translation": null,
    "lyrics_link": {
      "label": "查看完整英文歌词（Shazam）",
      "url": "https://www.shazam.com/song/1469550556/diamonds-and-rust",
      "provider": "Shazam (Apple)",
      "version": "Joan Baez",
      "notes": "页面标题为 Diamonds And Rust - Joan Baez: Song Lyrics，含完整英文歌词，无需登录即可阅读（抓取验证）。"
    }
  },
  "from-every-stage::Boulder to Birmingham": {
    "album": "From Every Stage",
    "album_year": 1976,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "这首歌是艾米萝·哈里斯为1973年去世的格拉姆·帕森斯写的挽歌，1975年收在她的专辑《Pieces of the Sky》中。歌中的人拒绝情歌与伤心故事，在飞机上、荒野大火与深夜公路边反复想起逝者。副歌借用福音歌的宗教意象，把思念说成一种近乎祈祷的愿望：只要能再看一眼那张脸，她愿意从科罗拉多的博尔德一路走到阿拉巴马的伯明翰。最痛的一层是她清楚知道自己终将活下去——哀伤不是要随他而去，而是要带着缺口继续生活。",
    "key_line_original": "the hardest part is knowing I'll survive",
    "key_line_zh": "最难的是，我知道自己终将活下去",
    "language": "en",
    "listening_note_zh": "1975年夏巡演现场录音，位于专辑电声乐队伴奏的后半程。贝兹唱这首刚问世不久的新歌时不煽情，靠清亮高音把副歌的祈祷感托起来；乐队的克制正衬出歌里压着的悲伤。",
    "lyrics_link": {
      "label": "在 Apple Music 查看原唱歌词（Emmylou Harris）",
      "notes": "链接为词曲作者本人的原始录音歌词页；贝兹1975年现场版歌词与原版基本一致。",
      "provider": "Apple Music",
      "url": "https://music.apple.com/us/album/boulder-to-birmingham/5559908?i=5559851",
      "version": "Emmylou Harris 原版（Pieces of the Sky, 1975）"
    },
    "songwriters": [
      "Emmylou Harris",
      "Bill Danoff"
    ],
    "sources": [
      "https://en.wikipedia.org/wiki/From_Every_Stage",
      "https://en.wikipedia.org/wiki/Boulder_to_Birmingham",
      "https://americansongwriter.com/emmylou-harris-channeled-her-heartbreak-into-a-song-that-was-covered-by-dolly-parton-and-joan-baez/",
      "https://music.apple.com/us/album/boulder-to-birmingham/5559908?i=5559851"
    ],
    "theme_zh": "悼念亡友：宁愿徒步千里，只求再见一面",
    "title": "Boulder to Birmingham",
    "verse_sections": [
      {
        "label_zh": "第一节：不想听情歌",
        "meaning_zh": "叙述者登上飞机只为飞行，脚下的大地只剩下草原与天空；她拒绝再听关于心碎与渴望的故事，因为那种感受她已经历过。"
      },
      {
        "label_zh": "荒野与大火的记忆",
        "meaning_zh": "上一次有这种感觉时，她身在荒野，峡谷燃着大火，她站在夜里的山上看着它烧——那是失去发生时的内心景象。"
      },
      {
        "label_zh": "副歌：从博尔德走到伯明翰",
        "meaning_zh": "她愿把灵魂安放在亚伯拉罕的怀中、把生命交托给救赎的恩典；只要能再见逝者一面，她愿徒步走完两座城市之间的漫长路途。"
      },
      {
        "label_zh": "第二节：知道自己会活下去",
        "meaning_zh": "她承认这一次真的被击中了，而最难的是明白自己终将活下去；夜里她听着95号公路上卡车的声音，假装那是能把她洗净的海潮。"
      },
      {
        "label_zh": "副歌重现",
        "meaning_zh": "祈祷般的愿望再次响起并收束全曲：路途再远、信仰再虔诚，也换不回那张脸，这正是挽歌的无力与深情。"
      }
    ]
  },
  "from-every-stage::Swing Low, Sweet Chariot": {
    "album": "From Every Stage",
    "album_year": 1976,
    "category": "A",
    "full_translation": {
      "background_zh": "非裔美国人传统灵歌，传为被奴役者华莱士·威利斯所作，最早印行于1872年费斯克大学朱比利歌手的《Jubilee Songs》，属公有领域。以下按1872年印本的副歌加四节翻译；口头流传中个别词句有异文（如末节末句亦有“still I know I'm heavenward bound”的唱法），贝兹现场所唱节数与顺序也可能与印本略有出入。",
      "sections": [
        {
          "heading_zh": "副歌",
          "lines": [
            {
              "original": "Swing low, sweet chariot,",
              "zh": "低低荡来吧，甜美的车驾，"
            },
            {
              "original": "Coming for to carry me home.",
              "zh": "来载我回家。"
            },
            {
              "original": "Swing low, sweet chariot,",
              "zh": "低低荡来吧，甜美的车驾，"
            },
            {
              "original": "Coming for to carry me home.",
              "zh": "来载我回家。"
            }
          ]
        },
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "I looked over Jordan, and what did I see,",
              "zh": "我望向约旦河彼岸，看见了什么，"
            },
            {
              "original": "Coming for to carry me home?",
              "zh": "来载我回家？"
            },
            {
              "original": "A band of angels coming after me,",
              "zh": "一队天使正向我而来，"
            },
            {
              "original": "Coming for to carry me home.",
              "zh": "来载我回家。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "If you get there before I do,",
              "zh": "如果你比我先到那里，"
            },
            {
              "original": "Coming for to carry me home,",
              "zh": "来载我回家，"
            },
            {
              "original": "Tell all my friends I'm coming too,",
              "zh": "告诉我所有的朋友，我也正在路上，"
            },
            {
              "original": "Coming for to carry me home.",
              "zh": "来载我回家。"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "The brightest day that ever I saw,",
              "zh": "我见过最明亮的一天，"
            },
            {
              "original": "Coming for to carry me home,",
              "zh": "来载我回家，"
            },
            {
              "original": "When Jesus washed my sins away,",
              "zh": "是耶稣洗去我罪孽的那一天，"
            },
            {
              "original": "Coming for to carry me home.",
              "zh": "来载我回家。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "I'm sometimes up and sometimes down,",
              "zh": "我有时振作，有时低沉，"
            },
            {
              "original": "Coming for to carry me home;",
              "zh": "来载我回家；"
            },
            {
              "original": "But still my soul feels heavenly bound,",
              "zh": "但我的灵魂仍感到正向天国而去，"
            },
            {
              "original": "Coming for to carry me home.",
              "zh": "来载我回家。"
            }
          ]
        }
      ],
      "source_url": "https://www.christianity.com/wiki/christian-life/swing-low-sweet-chariot.html",
      "verse_selection_note_zh": "译文采用1872年印本的完整文本（副歌+四节）；现场演唱通常每节后重唱副歌，贝兹版可能只选唱其中数节。"
    },
    "interpretation_zh": "这是非裔美国人灵歌中最著名的一首，传统上归于被奴役的华莱士·威利斯，1872年由费斯克大学朱比利歌手印行于《Jubilee Songs》。歌中“低低荡来的甜美车驾”源自圣经先知以利亚乘火车升天的意象；对被奴役的人而言，“回家”既指天国，也暗含脱离苦役、得自由的渴望。约旦河、天使队伍、洗去罪孽的明亮日子，都是把苦难人生望向彼岸安息的语言。贝兹在1975年现场唱它，接续的正是她早年民歌与民权运动的根脉。",
    "key_line_original": "Swing low, sweet chariot, coming for to carry me home",
    "key_line_zh": "低低荡来吧，甜美的车驾，来载我回家",
    "language": "en",
    "listening_note_zh": "1975年夏巡演现场，排在专辑电声乐队后半程的福音歌段落，与下一首《Oh, Happy Day》连成一组。贝兹的唱法庄重而舒展，让这首灵歌在摇滚乐队伴奏下仍保有圣歌的呼吸感。",
    "lyrics_link": null,
    "songwriters": [
      "Traditional (attributed to Wallace Willis)"
    ],
    "sources": [
      "https://en.wikipedia.org/wiki/From_Every_Stage",
      "https://www.christianity.com/wiki/christian-life/swing-low-sweet-chariot.html",
      "https://stackapella.com/songs/swing-low"
    ],
    "theme_zh": "黑人灵歌：盼望天国的车驾来接自己回家",
    "title": "Swing Low, Sweet Chariot",
    "verse_sections": null
  },
  "from-every-stage::Oh Happy Day": {
    "album": "From Every Stage",
    "album_year": 1976,
    "category": "D",
    "full_translation": null,
    "interpretation_zh": "这首歌有三层来源：歌词源头是18世纪牧师菲利普·多德里奇1755年的圣诗《O Happy Day》，19世纪爱德华·林鲍特为它配了“耶稣洗去我罪”的副歌；1967年埃德温·霍金斯把这段副歌改编成现代福音歌，1969年由埃德温·霍金斯歌手团唱成全球热门。底层圣诗虽已进入公有领域，但今天大家唱的旋律、结构与唱法是霍金斯的现代改编，仍受版权保护，所以本站只作大意并外链歌词。内容本身极简：反复庆祝罪被洗净，并学会警醒、祷告、每日喜乐地生活。",
    "key_line_original": "Oh happy day, when Jesus washed my sins away",
    "key_line_zh": "哦，快乐的日子，耶稣洗去了我的罪",
    "language": "en",
    "listening_note_zh": "1975年夏巡演现场，紧接《Swing Low, Sweet Chariot》，是专辑电声乐队后半程福音段落的高潮。贝兹以独唱带起呼应式的重复，乐队与现场气氛把这首合唱福音歌推得热烈明亮。",
    "lyrics_link": {
      "label": "在 Apple Music 查看歌词（The Edwin Hawkins Singers）",
      "notes": "底层圣诗为公有领域，但霍金斯的现代改编仍受版权保护，故外链其代表录音的歌词页；贝兹现场版所唱即这一改编的文本。",
      "provider": "Apple Music",
      "url": "https://music.apple.com/gb/song/oh-happy-day/1492500492",
      "version": "The Edwin Hawkins Singers 现代福音版（1969年热门录音）"
    },
    "songwriters": [
      "Edwin Hawkins",
      "Philip Doddridge"
    ],
    "sources": [
      "https://en.wikipedia.org/wiki/From_Every_Stage",
      "https://www.classical-music.com/articles/o-happy-day-lyrics",
      "https://music.apple.com/gb/song/oh-happy-day/1492500492"
    ],
    "theme_zh": "福音歌：罪被洗净的快乐日子",
    "title": "Oh Happy Day",
    "verse_sections": [
      {
        "label_zh": "主歌：快乐的日子",
        "meaning_zh": "反复高唱“哦，快乐的日子”，庆祝耶稣洗去歌者罪孽的那一刻；呼应式的重复本身就是福音歌的喜乐表达。"
      },
      {
        "label_zh": "桥段：学会警醒与祷告",
        "meaning_zh": "他教导歌者如何警醒、奋斗与祷告，并从此每日喜乐地生活——信仰不只是一次性的感动，而是日常的功课。"
      },
      {
        "label_zh": "呼应段：罪被洗净",
        "meaning_zh": "领唱与应答交替确认同一件事：耶稣洗去了歌者的罪。这段反复是全曲的情感核心，也是现场听众最容易跟唱的部分。"
      },
      {
        "label_zh": "主歌重现与收束",
        "meaning_zh": "“快乐的日子”一再回环、层层推高，在现场合唱般的氛围中结束；整首歌靠重复与律动而非叙事打动人。"
      }
    ]
  },
  "from-every-stage::Please Come to Boston": {
    "album": "From Every Stage",
    "album_year": 1976,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "戴夫·洛金斯1974年的成名作。漂泊的歌手先后在波士顿、丹佛与洛杉矶向心上人发出邀请：来吧，这里有房间、可以卖画、可以躲进雪山、可以住望海的房子。她每次都拒绝，反问他为何不回家、安定下来，并说自己是“田纳西来的那个人”的头号歌迷。歌的动人之处在于两种生活都真诚：他给不了安稳，她也不肯陪他流浪。贝兹把叙述视角翻转过来唱——由女声唱出邀请、再唱出拒绝，别有一层温柔的自嘲。",
    "key_line_original": "I'm the number one fan of the man from Tennessee",
    "key_line_zh": "我是那个田纳西来的男人头号歌迷",
    "language": "en",
    "listening_note_zh": "1975年夏巡演现场，位于专辑电声乐队伴奏的后半程。贝兹以女声演绎原本男性叙述者的歌，乐队的柔和律动衬出三段邀请的层层推进，结尾的重复像不肯死心的挽留。",
    "lyrics_link": {
      "label": "在 Shazam 查看原唱歌词（Dave Loggins）",
      "notes": "链接为词曲作者本人的原始录音歌词页；贝兹现场版个别词句（如人称）与原版略有出入。",
      "provider": "Shazam",
      "url": "https://www.shazam.com/song/271599161/please-come-to-boston",
      "version": "Dave Loggins 原版（1974）"
    },
    "songwriters": [
      "Dave Loggins"
    ],
    "sources": [
      "https://en.wikipedia.org/wiki/From_Every_Stage",
      "https://www.shazam.com/song/271599161/please-come-to-boston",
      "https://happyasis.com/video/video/external/video_id/2380?format=frame"
    ],
    "theme_zh": "漂泊者与守候者：三座城市，三次拒绝",
    "title": "Please Come to Boston",
    "verse_sections": [
      {
        "label_zh": "第一节：请来波士顿",
        "meaning_zh": "春天里他住在波士顿朋友家，房间宽敞；她可以在人行道上卖画，靠近他希望不久去工作的咖啡馆。他恳请她来。"
      },
      {
        "label_zh": "副歌：她的拒绝",
        "meaning_zh": "她说不，反问他为何不回家安定下来：波士顿不是他的城市，那里没有金子，也没有像她这样的人；她是那个田纳西男人的头号歌迷。"
      },
      {
        "label_zh": "第二节：请来丹佛",
        "meaning_zh": "雪落时他邀她去丹佛，躲进深山无人能寻，把“我爱你”的回声抛进峡谷，夜里醒着等它荡回来。她依然拒绝，理由如前。"
      },
      {
        "label_zh": "桥段：漂泊者的自白",
        "meaning_zh": "他承认漂泊的世界不停转动，梦想得失无数，而他始终需要一个可以为之歌唱的人——这是邀请背后的孤独。"
      },
      {
        "label_zh": "第三节：请来洛杉矶",
        "meaning_zh": "他邀她去洛杉矶定居一生，说独自经营加州生活太难；他有面朝大海的房子和山坡上的星光。她最后一次拒绝，仍自称他的头号歌迷。"
      }
    ]
  },
  "from-every-stage::Lily, Rosemary and the Jack of Hearts": {
    "album": "From Every Stage",
    "album_year": 1976,
    "category": "C",
    "full_translation": null,
    "interpretation_zh": "迪伦1975年《Blood on the Tracks》中的长篇叙事歌，十五节如一出西部电影。节庆散场后的小镇酒馆里，神秘的“红桃杰克”悄然现身；同伙在隔壁凿墙劫银行，他却在台前台后周旋于歌女莉莉、矿主大吉姆和吉姆的妻子罗斯玛丽之间。莉莉爱他，罗斯玛丽想借他了结与丈夫的旧账。最终吉姆死于背后的小刀，罗斯玛丽走上绞架，杰克不知所踪，只剩莉莉在空荡的酒馆里想他。贝兹曾说，迪伦当面向她念这首新词的记忆，催生了她自己的《Diamonds & Rust》。",
    "key_line_original": "lookin' like the Jack of Hearts",
    "key_line_zh": "看上去就像红桃杰克",
    "language": "en",
    "listening_note_zh": "1975年夏巡演现场，长达近九分钟，是专辑电声乐队后半程的叙事重头戏。贝兹一字不落唱完十五节，乐队以轻快的律动推着故事走，现场听众的反应也随剧情起伏。",
    "lyrics_link": {
      "label": "在 Bob Dylan 官网查看完整歌词",
      "notes": "迪伦官方网站的权威歌词页；贝兹1975年现场版基本逐节照唱原词。",
      "provider": "bobdylan.com",
      "url": "https://www.bobdylan.com/songs/lily-rosemary-and-jack-hearts/",
      "version": "Bob Dylan 原版（Blood on the Tracks, 1975）"
    },
    "songwriters": [
      "Bob Dylan"
    ],
    "sources": [
      "https://en.wikipedia.org/wiki/From_Every_Stage",
      "https://www.bobdylan.com/songs/lily-rosemary-and-jack-hearts/",
      "https://www.shazam.com/song/158321231/lily-rosemary-and-the-jack-of-hearts"
    ],
    "theme_zh": "西部叙事长歌：红桃杰克、两个女人与一场劫案",
    "title": "Lily, Rosemary and the Jack of Hearts",
    "verse_sections": [
      {
        "label_zh": "第一幕：杰克登场（第1–3节）",
        "meaning_zh": "节庆结束、赌轮停转，有点理智的人都已离开小镇；酒馆墙里传来凿墙声。红桃杰克站在门口，走进镜厅请全场喝酒，又低调退到角落。后后台，歌女莉莉正打牌，恰好抽到了红桃杰克——命运的牌面就此定下。"
      },
      {
        "label_zh": "第二幕：大吉姆与罗斯玛丽（第4–6节）",
        "meaning_zh": "镇上唯一的钻石矿主大吉姆带着保镖与银手杖登场，予取予求；他的妻子罗斯玛丽随后溜进侧门，却发现丈夫心不在焉。大吉姆盯着杰克，觉得这张脸似曾相识；灯光暗下时，两个男人隔着人群对视，莉莉成了焦点。"
      },
      {
        "label_zh": "第三幕：莉莉的身世与绞刑法官（第7–8节）",
        "meaning_zh": "莉莉出身破碎家庭，阅人无数，却从未遇过杰克这样的人。绞刑的法官悄然入场受人款待，凿墙声仍在继续却无人留意；人人都知道莉莉戴着吉姆的戒指，没什么能介入她与“国王”之间——除非是红桃杰克。"
      },
      {
        "label_zh": "第四幕：罗斯玛丽的决心（第9节）",
        "meaning_zh": "罗斯玛丽借酒浇愁，在刀刃上看见自己的倒影；她厌倦了扮演大吉姆妻子的角色，做过许多坏事，甚至自杀未遂，只想在死前做一件好事。她把全部希望押在了红桃杰克身上。"
      },
      {
        "label_zh": "第五幕：后台的相会（第10–12节）",
        "meaning_zh": "莉莉洗去妆容、埋掉裙子，与杰克在化妆间相会，笑谈运气与生死；走廊里脚步声逼近。后台经理察觉异样却找不到清醒的法官，杰克扮作修士从容脱身——没有哪个演员比他更会演。莉莉紧抱着他，他却感到门外嫉妒与恐惧的气息。"
      },
      {
        "label_zh": "第六幕：劫案得手（第13–14节）",
        "meaning_zh": "化妆间的门被撞开，左轮手枪咔哒作响：大吉姆站在门口，罗斯玛丽紧随其后，目光镇定，身子却向杰克倾斜。与此同时，隔壁两间房外，同伙终于凿穿墙壁、洗劫了银行金库，在河边黑暗中等最后一名成员归队——没有红桃杰克，他们走不远。"
      },
      {
        "label_zh": "尾声：绞刑日与空酒馆（第15–16节）",
        "meaning_zh": "次日天色阴黑，是行刑的日子：大吉姆背中一记小刀而死，罗斯玛丽走上绞架毫不眨眼，法官难得清醒，唯独红桃杰克不见踪影。酒馆空无一人，挂着“停业整修”的牌子；莉莉洗去发色，想着父亲、罗斯玛丽与法律，但想得最多的，还是红桃杰克。"
      }
    ]
  },
  "from-every-stage::The Night They Drove Old Dixie Down": {
    "album": "From Every Stage",
    "album_year": 1976,
    "title": "The Night They Drove Old Dixie Down",
    "category": "C",
    "songwriters": [
      "Robbie Robertson"
    ],
    "language": "en",
    "theme_zh": "内战末期一个南方穷白人铁路工人的自述：饥饿、弟弟战死与故土陷落，副歌却像节日合唱。",
    "interpretation_zh": "罗比·罗伯逊为乐队The Band写的这首歌1969年发表，利文·赫尔姆主唱；贝兹1971年的翻唱成为她最大的单曲成功，美国流行榜第3位、英国第6位。她当年是听唱片学歌、没看过印刷歌词，唱错了几处：把斯通曼骑兵听成“许多骑兵”，把罗伯特·E·李唱得像一艘船，后来演出时改回原词。歌中主人公维吉尔·凯恩是虚构的丹维尔铁路工人，弟弟十八岁死于北方士兵之手。贝兹明亮的大合唱让挽歌带上庆典感，这正是它走红也惹争议的原因。",
    "key_line_original": "the night they drove old Dixie down",
    "key_line_zh": "他们攻陷旧南方迪克西的那一夜。",
    "listening_note_zh": "听副歌里她从录音室里召集的大合唱如何涌起，与主歌的个人叙述形成人群与个体的对照。 1975年现场版有电声乐队，南方挽歌的重量更足；中文内容复用1971年版条目。",
    "sources": [
      "https://americansongwriter.com/remembering-when-joan-baez-messed-up-the-lyrics-to-a-classic-by-the-band-and-walked-away-with-her-biggest-hit-in-1971/",
      "https://theband.hiof.no/albums/blessed_are.html",
      "https://en.wikipedia.org/wiki/Blessed_Are..."
    ],
    "verse_sections": [
      {
        "label_zh": "第一节",
        "meaning_zh": "维吉尔·凯恩在丹维尔铁路工作，直到北方骑兵来拆毁铁轨。1865年冬天他们饥饿濒死，里士满陷落的那一刻他记得清清楚楚。战争先以生计被毁的方式到来。"
      },
      {
        "label_zh": "副歌",
        "meaning_zh": "“他们攻陷迪克西的那一夜”钟声响起、人群歌唱，只剩下无词的哼唱。败亡被唱成一场众人参与的仪式，欢腾与哀伤难以分辨，哼唱代替了说不出口的话。"
      },
      {
        "label_zh": "第二节",
        "meaning_zh": "回到田纳西的妻子身边，她喊他来看罗伯特·E·李经过。他不介意劈柴、不在乎钱作废，只说人们可以拿走所需，却不该夺走最好的东西。"
      },
      {
        "label_zh": "第三节",
        "meaning_zh": "他像父亲一样靠劳动生活，弟弟却在十八岁时以叛军身份战死。他对着脚下的泥土发誓：一个凯恩倒下后，再也扶不起来。家族的伤口就此定型。"
      }
    ],
    "full_translation": null,
    "lyrics_link": {
      "label": "完整英文歌词（Apple Music，Joan Baez 版）",
      "url": "https://music.apple.com/us/album/the-night-they-drove-old-dixie-down/711619430?i=711619575&uo=4",
      "provider": "Apple Music",
      "version": "Joan Baez 版",
      "language": "en",
      "notes": "此为贝兹版单曲页（出自精选集条目）；与本专辑录音为同一时期版本，个别听错的词以贝兹演唱为准。"
    }
  },
  "from-every-stage::Amazing Grace": {
    "album": "From Every Stage",
    "album_year": 1976,
    "category": "A",
    "full_translation": {
      "background_zh": "词：约翰·牛顿，1779年印于《Olney Hymns》；曲：传统曲调《New Britain》。词曲均属公有领域。以下译牛顿原作六节，并附后世常唱的匿名结尾节（“一万年”一节并非牛顿所作，19世纪起被添入，流传极广）。",
      "sections": [
        {
          "heading_zh": "第一节",
          "lines": [
            {
              "original": "Amazing grace! How sweet the sound",
              "zh": "奇异恩典，何等甘甜，"
            },
            {
              "original": "That saved a wretch like me!",
              "zh": "拯救了我这样可怜的人！"
            },
            {
              "original": "I once was lost, but now am found;",
              "zh": "我曾迷失，如今已被寻回；"
            },
            {
              "original": "Was blind, but now I see.",
              "zh": "曾是盲目，如今得见光明。"
            }
          ]
        },
        {
          "heading_zh": "第二节",
          "lines": [
            {
              "original": "'Twas grace that taught my heart to fear,",
              "zh": "是恩典教我的心学会敬畏，"
            },
            {
              "original": "And grace my fears relieved;",
              "zh": "也是恩典解除了我的恐惧；"
            },
            {
              "original": "How precious did that grace appear",
              "zh": "那恩典显得何等宝贵，"
            },
            {
              "original": "The hour I first believed!",
              "zh": "在我初次相信的那一刻！"
            }
          ]
        },
        {
          "heading_zh": "第三节",
          "lines": [
            {
              "original": "Through many dangers, toils and snares,",
              "zh": "历经许多危险、劳苦与网罗，"
            },
            {
              "original": "I have already come;",
              "zh": "我已经一路走来；"
            },
            {
              "original": "'Tis grace hath brought me safe thus far,",
              "zh": "是恩典带我平安走到如今，"
            },
            {
              "original": "And grace will lead me home.",
              "zh": "恩典也必引我回家。"
            }
          ]
        },
        {
          "heading_zh": "第四节",
          "lines": [
            {
              "original": "The Lord has promised good to me,",
              "zh": "主已应许要赐福给我，"
            },
            {
              "original": "His Word my hope secures;",
              "zh": "他的话语坚固我的盼望；"
            },
            {
              "original": "He will my Shield and Portion be,",
              "zh": "他必作我的盾牌与产业，"
            },
            {
              "original": "As long as life endures.",
              "zh": "只要我生命尚存。"
            }
          ]
        },
        {
          "heading_zh": "第五节",
          "lines": [
            {
              "original": "Yea, when this flesh and heart shall fail,",
              "zh": "是的，当这血肉与心脏衰残，"
            },
            {
              "original": "And mortal life shall cease,",
              "zh": "当必死的生命止息，"
            },
            {
              "original": "I shall possess, within the veil,",
              "zh": "我将在幔内得着"
            },
            {
              "original": "A life of joy and peace.",
              "zh": "喜乐与平安的生命。"
            }
          ]
        },
        {
          "heading_zh": "第六节",
          "lines": [
            {
              "original": "The earth shall soon dissolve like snow,",
              "zh": "大地不久将如雪消融，"
            },
            {
              "original": "The sun forbear to shine;",
              "zh": "太阳也不再发光；"
            },
            {
              "original": "But God, Who called me here below,",
              "zh": "但那在地上呼召我的上帝，"
            },
            {
              "original": "Shall be forever mine.",
              "zh": "将永远属于我。"
            }
          ]
        },
        {
          "heading_zh": "结尾节（后世添入，作者不详）",
          "lines": [
            {
              "original": "When we've been there ten thousand years,",
              "zh": "当我们在那里度过一万年，"
            },
            {
              "original": "Bright shining as the sun,",
              "zh": "如太阳般明亮照耀，"
            },
            {
              "original": "We've no less days to sing God's praise",
              "zh": "我们颂赞上帝的日子不会减少，"
            },
            {
              "original": "Than when we'd first begun.",
              "zh": "与最初开始时一样长久。"
            }
          ]
        }
      ],
      "source_url": "https://openhymnal.org/Lyrics/Amazing_Grace-New_Britain.html",
      "verse_selection_note_zh": "贝兹现场可能只选唱其中数节（常见唱法为第1、2、3节加结尾节）；此处给出完整文本供对照。"
    },
    "interpretation_zh": "约翰·牛顿年轻时从事奴隶贸易，1748年在一场风暴中呼求上帝，此后转向信仰、成为牧师与废奴者。他为1773年元旦讲道写下这首诗，1779年印于《Olney Hymns》；后来配上美国民间曲调《New Britain》，成为英语世界传唱最广的圣诗。歌词是牛顿的自传：迷失而被寻回、盲目而得看见，历经危险劳苦仍被恩典带回家。它既是教堂圣诗，也成了民歌与黑人灵歌的共同语言，贝兹以它为整张现场专辑收尾，分量不言而喻。",
    "key_line_original": "I once was lost, but now am found",
    "key_line_zh": "我曾迷失，如今已被寻回",
    "language": "en",
    "listening_note_zh": "1975年夏巡演现场的专辑压轴曲，排在电声乐队后半程之末。贝兹唱得庄严克制，让这首人人耳熟的圣诗成为整场演出的祝福与告别，现场的安静本身就是回响。",
    "lyrics_link": null,
    "songwriters": [
      "John Newton",
      "Traditional"
    ],
    "sources": [
      "https://en.wikipedia.org/wiki/From_Every_Stage",
      "https://hymnary.org/text/amazing_grace_how_sweet_the_sound?page=10&tab=rtunes&extended=true",
      "https://openhymnal.org/Lyrics/Amazing_Grace-New_Britain.html"
    ],
    "theme_zh": "圣诗：奇异恩典，失而复得、盲而复明",
    "title": "Amazing Grace",
    "verse_sections": null
  }
};
