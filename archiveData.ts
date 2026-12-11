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

// Early studio albums batch 1 (1960/1961/1964): 39 tracks.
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
  "joan-baez-5": "1964 年的《Joan Baez/5》是转折点：她开始唱同时代人的歌——Phil Ochs、Bob Dylan、Johnny Cash，也唱纪念伯明翰教堂爆炸案的《Birmingham Sunday》。受保护的歌本站提供逐段中文大意和原文链接；三首传统民谣则有完整中文翻译。"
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
  }
};
