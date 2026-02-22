// ===== DART TRIP — Main Application =====

const US_TOPO_URL = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json';

// State FIPS code → name mapping
const STATE_NAMES = {
  '01': 'Alabama', '02': 'Alaska', '04': 'Arizona', '05': 'Arkansas',
  '06': 'California', '08': 'Colorado', '09': 'Connecticut', '10': 'Delaware',
  '11': 'District of Columbia', '12': 'Florida', '13': 'Georgia', '15': 'Hawaii',
  '16': 'Idaho', '17': 'Illinois', '18': 'Indiana', '19': 'Iowa',
  '20': 'Kansas', '21': 'Kentucky', '22': 'Louisiana', '23': 'Maine',
  '24': 'Maryland', '25': 'Massachusetts', '26': 'Michigan', '27': 'Minnesota',
  '28': 'Mississippi', '29': 'Missouri', '30': 'Montana', '31': 'Nebraska',
  '32': 'Nevada', '33': 'New Hampshire', '34': 'New Jersey', '35': 'New Mexico',
  '36': 'New York', '37': 'North Carolina', '38': 'North Dakota', '39': 'Ohio',
  '40': 'Oklahoma', '41': 'Oregon', '42': 'Pennsylvania', '44': 'Rhode Island',
  '45': 'South Carolina', '46': 'South Dakota', '47': 'Tennessee', '48': 'Texas',
  '49': 'Utah', '50': 'Vermont', '51': 'Virginia', '53': 'Washington',
  '54': 'West Virginia', '55': 'Wisconsin', '56': 'Wyoming'
};

// Fun facts / taglines for each state
const STATE_TAGLINES = {
  'Alabama': 'Sweet Home Alabama — BBQ and Southern charm await!',
  'Alaska': 'The Last Frontier — glaciers, bears, and endless wilderness.',
  'Arizona': 'Land of the Grand Canyon — sunsets you won\'t believe.',
  'Arkansas': 'The Natural State — hot springs and diamond mines.',
  'California': 'The Golden State — beaches, tech, and tacos.',
  'Colorado': 'Rocky Mountain high — skiing and craft beer paradise.',
  'Connecticut': 'The Constitution State — charming New England vibes.',
  'Delaware': 'The First State — small but mighty.',
  'District of Columbia': 'The Nation\'s Capital — monuments and museums galore.',
  'Florida': 'The Sunshine State — theme parks and ocean breeze.',
  'Georgia': 'The Peach State — Atlanta skyline meets Southern soul.',
  'Hawaii': 'Aloha! — volcanic islands and tropical paradise.',
  'Idaho': 'The Gem State — potatoes, mountains, and starry skies.',
  'Illinois': 'The Land of Lincoln — deep-dish pizza in Chicago.',
  'Indiana': 'The Hoosier State — home of the Indy 500.',
  'Iowa': 'The Hawkeye State — cornfields and friendly faces.',
  'Kansas': 'The Sunflower State — you\'re not in Kansas anymore... wait.',
  'Kentucky': 'The Bluegrass State — bourbon and horse racing.',
  'Louisiana': 'Laissez les bons temps rouler — jazz, gumbo, and Mardi Gras.',
  'Maine': 'Vacationland — lobster rolls and lighthouse views.',
  'Maryland': 'The Old Line State — crabs and Chesapeake Bay.',
  'Massachusetts': 'The Bay State — history, Harvard, and clam chowder.',
  'Michigan': 'The Great Lakes State — surrounded by freshwater seas.',
  'Minnesota': 'Land of 10,000 Lakes — nice people, cold winters.',
  'Mississippi': 'The Magnolia State — blues music born here.',
  'Missouri': 'The Show-Me State — Gateway Arch awaits.',
  'Montana': 'Big Sky Country — vast open spaces and wildlife.',
  'Nebraska': 'The Cornhusker State — wide plains and warm hearts.',
  'Nevada': 'The Silver State — Vegas lights and desert nights.',
  'New Hampshire': 'Live Free or Die — mountains and maple syrup.',
  'New Jersey': 'The Garden State — boardwalks and boss attitude.',
  'New Mexico': 'Land of Enchantment — art, aliens, and adobe.',
  'New York': 'The Empire State — the city that never sleeps.',
  'North Carolina': 'The Tar Heel State — beaches to Blue Ridge.',
  'North Dakota': 'The Peace Garden State — rugged Badlands beauty.',
  'Ohio': 'The Buckeye State — Rock & Roll Hall of Fame.',
  'Oklahoma': 'The Sooner State — where the wind comes sweeping.',
  'Oregon': 'The Beaver State — forests, coast, and coffee culture.',
  'Pennsylvania': 'The Keystone State — Philly cheesesteaks and freedom.',
  'Rhode Island': 'The Ocean State — tiny but full of coastline.',
  'South Carolina': 'The Palmetto State — Charleston charm and beach vibes.',
  'South Dakota': 'Mount Rushmore State — presidential faces in stone.',
  'Tennessee': 'The Volunteer State — Nashville music and Memphis BBQ.',
  'Texas': 'The Lone Star State — everything\'s bigger here.',
  'Utah': 'The Beehive State — five stunning national parks.',
  'Vermont': 'The Green Mountain State — fall foliage and chill vibes.',
  'Virginia': 'Old Dominion — history around every corner.',
  'Washington': 'The Evergreen State — coffee, tech, and rain.',
  'West Virginia': 'Mountain State — wild, wonderful country roads.',
  'Wisconsin': 'America\'s Dairyland — cheese curds and Packers pride.',
  'Wyoming': 'The Cowboy State — Yellowstone and wide open range.'
};

// Iconic local food for each state (wiki = Wikipedia article title for image)
const STATE_FOODS = {
  'Alabama': { dish: 'Fried Green Tomatoes', emoji: '🍅', wiki: 'Fried_green_tomatoes' },
  'Alaska': { dish: 'King Crab Legs', emoji: '🦀', wiki: 'King_crab' },
  'Arizona': { dish: 'Sonoran Hot Dog', emoji: '🌭', wiki: 'Sonoran_hot_dog' },
  'Arkansas': { dish: 'Fried Catfish', emoji: '🐟', wiki: 'Catfish_as_food' },
  'California': { dish: 'Fish Tacos', emoji: '🌮', wiki: 'Fish_taco' },
  'Colorado': { dish: 'Green Chile Cheeseburger', emoji: '🍔', wiki: 'Green_chile' },
  'Connecticut': { dish: 'New Haven-Style Pizza', emoji: '🍕', wiki: 'New_Haven-style_pizza' },
  'Delaware': { dish: 'Scrapple', emoji: '🍳', wiki: 'Scrapple' },
  'District of Columbia': { dish: 'Half-Smoke', emoji: '🌭', wiki: 'Half-smoke' },
  'Florida': { dish: 'Key Lime Pie', emoji: '🥧', wiki: 'Key_lime_pie' },
  'Georgia': { dish: 'Peach Cobbler', emoji: '🍑', wiki: 'Cobbler_(food)' },
  'Hawaii': { dish: 'Poke Bowl', emoji: '🍣', wiki: 'Poke_(Hawaiian_dish)' },
  'Idaho': { dish: 'Baked Potato', emoji: '🥔', wiki: 'Baked_potato' },
  'Illinois': { dish: 'Chicago Deep-Dish Pizza', emoji: '🍕', wiki: 'Chicago-style_pizza' },
  'Indiana': { dish: 'Pork Tenderloin Sandwich', emoji: '🥪', wiki: 'Pork_tenderloin_sandwich' },
  'Iowa': { dish: 'Loose Meat Sandwich', emoji: '🥩', wiki: 'Maid-Rite' },
  'Kansas': { dish: 'BBQ Burnt Ends', emoji: '🍖', wiki: 'Burnt_ends' },
  'Kentucky': { dish: 'Hot Brown', emoji: '🥪', wiki: 'Hot_Brown' },
  'Louisiana': { dish: 'Gumbo', emoji: '🍲', wiki: 'Gumbo' },
  'Maine': { dish: 'Lobster Roll', emoji: '🦞', wiki: 'Lobster_roll' },
  'Maryland': { dish: 'Crab Cakes', emoji: '🦀', wiki: 'Crab_cake' },
  'Massachusetts': { dish: 'Clam Chowder', emoji: '🍜', wiki: 'Clam_chowder' },
  'Michigan': { dish: 'Detroit-Style Pizza', emoji: '🍕', wiki: 'Detroit-style_pizza' },
  'Minnesota': { dish: 'Tater Tot Hotdish', emoji: '🥘', wiki: 'Hotdish' },
  'Mississippi': { dish: 'Mississippi Mud Pie', emoji: '🥧', wiki: 'Mississippi_mud_pie' },
  'Missouri': { dish: 'St. Louis Ribs', emoji: '🍖', wiki: 'St._Louis-style_barbecue' },
  'Montana': { dish: 'Bison Burger', emoji: '🍔', wiki: 'Bison_hunting' },
  'Nebraska': { dish: 'Runza', emoji: '🥪', wiki: 'Runza' },
  'Nevada': { dish: 'Prime Rib', emoji: '🥩', wiki: 'Prime_rib' },
  'New Hampshire': { dish: 'Maple Syrup', emoji: '🥞', wiki: 'Maple_syrup' },
  'New Jersey': { dish: 'Pork Roll', emoji: '🥚', wiki: 'Pork_roll' },
  'New Mexico': { dish: 'Green Chile Stew', emoji: '🌶️', wiki: 'New_Mexican_cuisine' },
  'New York': { dish: 'New York Pizza', emoji: '🍕', wiki: 'New_York-style_pizza' },
  'North Carolina': { dish: 'Pulled Pork BBQ', emoji: '🍖', wiki: 'Pulled_pork' },
  'North Dakota': { dish: 'Knoephla Soup', emoji: '🍲', wiki: 'Knoephla' },
  'Ohio': { dish: 'Cincinnati Chili', emoji: '🌶️', wiki: 'Cincinnati_chili' },
  'Oklahoma': { dish: 'Chicken-Fried Steak', emoji: '🥩', wiki: 'Chicken_fried_steak' },
  'Oregon': { dish: 'Marionberry Pie', emoji: '🥧', wiki: 'Marionberry' },
  'Pennsylvania': { dish: 'Philly Cheesesteak', emoji: '🥖', wiki: 'Cheesesteak' },
  'Rhode Island': { dish: 'Stuffies', emoji: '🐚', wiki: 'Stuffie' },
  'South Carolina': { dish: 'Shrimp & Grits', emoji: '🍤', wiki: 'Shrimp_and_grits' },
  'South Dakota': { dish: 'Chislic', emoji: '🥩', wiki: 'Chislic' },
  'Tennessee': { dish: 'Nashville Hot Chicken', emoji: '🍗', wiki: 'Nashville_hot_chicken' },
  'Texas': { dish: 'Brisket', emoji: '🥩', wiki: 'Brisket' },
  'Utah': { dish: 'Funeral Potatoes', emoji: '🥔', wiki: 'Funeral_potatoes' },
  'Vermont': { dish: 'Cheddar & Apple Pie', emoji: '🧀', wiki: 'Cheddar_cheese' },
  'Virginia': { dish: 'Virginia Ham', emoji: '🍖', wiki: 'Country_ham' },
  'Washington': { dish: 'Geoduck', emoji: '🦪', wiki: 'Geoduck' },
  'West Virginia': { dish: 'Pepperoni Roll', emoji: '🥖', wiki: 'Pepperoni_roll' },
  'Wisconsin': { dish: 'Cheese Curds', emoji: '🧀', wiki: 'Cheese_curd' },
  'Wyoming': { dish: 'Elk Steak', emoji: '🥩', wiki: 'Elk_meat' }
};

// Famous attraction for each state
const STATE_ATTRACTIONS = {
  'Alabama': { name: 'Gulf Shores Beach', wiki: 'Gulf_Shores,_Alabama' },
  'Alaska': { name: 'Denali', wiki: 'Denali' },
  'Arizona': { name: 'Grand Canyon', wiki: 'Grand_Canyon' },
  'Arkansas': { name: 'Hot Springs NP', wiki: 'Hot_Springs_National_Park' },
  'California': { name: 'Golden Gate Bridge', wiki: 'Golden_Gate_Bridge' },
  'Colorado': { name: 'Rocky Mountain NP', wiki: 'Rocky_Mountain_National_Park' },
  'Connecticut': { name: 'Yale University', wiki: 'Yale_University' },
  'Delaware': { name: 'Rehoboth Beach', wiki: 'Rehoboth_Beach,_Delaware' },
  'District of Columbia': { name: 'Lincoln Memorial', wiki: 'Lincoln_Memorial' },
  'Florida': { name: 'Everglades', wiki: 'Everglades' },
  'Georgia': { name: 'Savannah Historic District', wiki: 'Savannah,_Georgia' },
  'Hawaii': { name: 'Waikiki Beach', wiki: 'Waikiki' },
  'Idaho': { name: 'Craters of the Moon', wiki: 'Craters_of_the_Moon_National_Monument_and_Preserve' },
  'Illinois': { name: 'Cloud Gate (The Bean)', wiki: 'Cloud_Gate' },
  'Indiana': { name: 'Indianapolis Motor Speedway', wiki: 'Indianapolis_Motor_Speedway' },
  'Iowa': { name: 'Field of Dreams', wiki: 'Field_of_Dreams' },
  'Kansas': { name: 'Monument Rocks', wiki: 'Monument_Rocks_(Kansas)' },
  'Kentucky': { name: 'Mammoth Cave', wiki: 'Mammoth_Cave_National_Park' },
  'Louisiana': { name: 'French Quarter', wiki: 'French_Quarter' },
  'Maine': { name: 'Acadia National Park', wiki: 'Acadia_National_Park' },
  'Maryland': { name: 'Inner Harbor', wiki: 'Inner_Harbor' },
  'Massachusetts': { name: 'Freedom Trail', wiki: 'Freedom_Trail' },
  'Michigan': { name: 'Mackinac Island', wiki: 'Mackinac_Island' },
  'Minnesota': { name: 'Boundary Waters', wiki: 'Boundary_Waters_Canoe_Area_Wilderness' },
  'Mississippi': { name: 'Natchez Trace', wiki: 'Natchez_Trace_Parkway' },
  'Missouri': { name: 'Gateway Arch', wiki: 'Gateway_Arch' },
  'Montana': { name: 'Glacier National Park', wiki: 'Glacier_National_Park_(U.S.)' },
  'Nebraska': { name: 'Chimney Rock', wiki: 'Chimney_Rock_National_Historic_Site' },
  'Nevada': { name: 'Las Vegas Strip', wiki: 'Las_Vegas_Strip' },
  'New Hampshire': { name: 'White Mountains', wiki: 'White_Mountains_(New_Hampshire)' },
  'New Jersey': { name: 'Atlantic City Boardwalk', wiki: 'Atlantic_City_Boardwalk' },
  'New Mexico': { name: 'Carlsbad Caverns', wiki: 'Carlsbad_Caverns_National_Park' },
  'New York': { name: 'Statue of Liberty', wiki: 'Statue_of_Liberty' },
  'North Carolina': { name: 'Blue Ridge Parkway', wiki: 'Blue_Ridge_Parkway' },
  'North Dakota': { name: 'Theodore Roosevelt NP', wiki: 'Theodore_Roosevelt_National_Park' },
  'Ohio': { name: 'Rock & Roll Hall of Fame', wiki: 'Rock_and_Roll_Hall_of_Fame' },
  'Oklahoma': { name: 'OKC National Memorial', wiki: 'Oklahoma_City_National_Memorial' },
  'Oregon': { name: 'Crater Lake', wiki: 'Crater_Lake' },
  'Pennsylvania': { name: 'Liberty Bell', wiki: 'Liberty_Bell' },
  'Rhode Island': { name: 'Newport Mansions', wiki: 'Newport_Mansions' },
  'South Carolina': { name: 'Charleston', wiki: 'Charleston,_South_Carolina' },
  'South Dakota': { name: 'Mount Rushmore', wiki: 'Mount_Rushmore' },
  'Tennessee': { name: 'Great Smoky Mountains', wiki: 'Great_Smoky_Mountains_National_Park' },
  'Texas': { name: 'The Alamo', wiki: 'Alamo_Mission_in_San_Antonio' },
  'Utah': { name: 'Zion National Park', wiki: 'Zion_National_Park' },
  'Vermont': { name: 'Stowe', wiki: 'Stowe,_Vermont' },
  'Virginia': { name: 'Shenandoah NP', wiki: 'Shenandoah_National_Park' },
  'Washington': { name: 'Mount Rainier', wiki: 'Mount_Rainier' },
  'West Virginia': { name: 'New River Gorge', wiki: 'New_River_Gorge_National_Park_and_Preserve' },
  'Wisconsin': { name: 'Door County', wiki: 'Door_County,_Wisconsin' },
  'Wyoming': { name: 'Yellowstone', wiki: 'Yellowstone_National_Park' }
};

// Top 3 iconic restaurants for each state (name + city for Google Maps link)
const STATE_RESTAURANTS = {
  'Alabama': [
    { name: 'Highlands Bar and Grill', city: 'Birmingham' },
    { name: 'Dreamland Bar-B-Que', city: 'Tuscaloosa' },
    { name: 'Wintzell\'s Oyster House', city: 'Mobile' }
  ],
  'Alaska': [
    { name: 'Club Paris', city: 'Anchorage' },
    { name: 'The Hangar on the Wharf', city: 'Juneau' },
    { name: 'Tracy\'s King Crab Shack', city: 'Juneau' }
  ],
  'Arizona': [
    { name: 'El Charro Cafe', city: 'Tucson' },
    { name: 'Pizzeria Bianco', city: 'Phoenix' },
    { name: 'Durant\'s', city: 'Phoenix' }
  ],
  'Arkansas': [
    { name: 'McClard\'s Bar-B-Q', city: 'Hot Springs' },
    { name: 'Doe\'s Eat Place', city: 'Little Rock' },
    { name: 'The Hive', city: 'Bentonville' }
  ],
  'California': [
    { name: 'Chez Panisse', city: 'Berkeley' },
    { name: 'In-N-Out Burger', city: 'Los Angeles' },
    { name: 'French Laundry', city: 'Yountville' }
  ],
  'Colorado': [
    { name: 'The Fort', city: 'Morrison' },
    { name: 'Buckhorn Exchange', city: 'Denver' },
    { name: 'Frasca Food and Wine', city: 'Boulder' }
  ],
  'Connecticut': [
    { name: 'Frank Pepe Pizzeria Napoletana', city: 'New Haven' },
    { name: 'Louis\' Lunch', city: 'New Haven' },
    { name: 'Sally\'s Apizza', city: 'New Haven' }
  ],
  'Delaware': [
    { name: 'Harry\'s Savoy Grill', city: 'Wilmington' },
    { name: 'Charcoal Pit', city: 'Wilmington' },
    { name: 'Dogfish Head Brewings & Eats', city: 'Rehoboth Beach' }
  ],
  'District of Columbia': [
    { name: 'Ben\'s Chili Bowl', city: 'Washington' },
    { name: 'Old Ebbitt Grill', city: 'Washington' },
    { name: 'Le Diplomate', city: 'Washington' }
  ],
  'Florida': [
    { name: 'Joe\'s Stone Crab', city: 'Miami Beach' },
    { name: 'Columbia Restaurant', city: 'Tampa' },
    { name: 'Versailles Restaurant', city: 'Miami' }
  ],
  'Georgia': [
    { name: 'Mary Mac\'s Tea Room', city: 'Atlanta' },
    { name: 'The Olde Pink House', city: 'Savannah' },
    { name: 'Mrs. Wilkes Dining Room', city: 'Savannah' }
  ],
  'Hawaii': [
    { name: 'Mama\'s Fish House', city: 'Paia' },
    { name: 'Helena\'s Hawaiian Food', city: 'Honolulu' },
    { name: 'Merriman\'s', city: 'Waimea' }
  ],
  'Idaho': [
    { name: 'Big Jud\'s', city: 'Boise' },
    { name: 'Chandlers Steakhouse', city: 'Boise' },
    { name: 'The Cellar', city: 'Coeur d\'Alene' }
  ],
  'Illinois': [
    { name: 'Alinea', city: 'Chicago' },
    { name: 'Lou Malnati\'s Pizzeria', city: 'Chicago' },
    { name: 'Portillo\'s', city: 'Chicago' }
  ],
  'Indiana': [
    { name: 'St. Elmo Steak House', city: 'Indianapolis' },
    { name: 'Nick\'s Kitchen', city: 'Huntington' },
    { name: 'Cafe Patachou', city: 'Indianapolis' }
  ],
  'Iowa': [
    { name: 'Archie\'s Waeside', city: 'Le Mars' },
    { name: 'Zombie Burger + Drink Lab', city: 'Des Moines' },
    { name: 'Maid-Rite', city: 'Marshalltown' }
  ],
  'Kansas': [
    { name: 'Joe\'s Kansas City Bar-B-Que', city: 'Kansas City' },
    { name: 'Brookville Hotel', city: 'Abilene' },
    { name: 'The Anchor', city: 'Wichita' }
  ],
  'Kentucky': [
    { name: 'Jack Fry\'s', city: 'Louisville' },
    { name: 'Moonlite Bar-B-Q Inn', city: 'Owensboro' },
    { name: 'The Brown Hotel', city: 'Louisville' }
  ],
  'Louisiana': [
    { name: 'Commander\'s Palace', city: 'New Orleans' },
    { name: 'Cafe Du Monde', city: 'New Orleans' },
    { name: 'Galatoire\'s', city: 'New Orleans' }
  ],
  'Maine': [
    { name: 'Red\'s Eats', city: 'Wiscasset' },
    { name: 'Eventide Oyster Co.', city: 'Portland' },
    { name: 'Fore Street', city: 'Portland' }
  ],
  'Maryland': [
    { name: 'Faidley Seafood', city: 'Baltimore' },
    { name: 'Thames Street Oyster House', city: 'Baltimore' },
    { name: 'The Inn at Perry Cabin', city: 'St. Michaels' }
  ],
  'Massachusetts': [
    { name: 'Union Oyster House', city: 'Boston' },
    { name: 'Neptune Oyster', city: 'Boston' },
    { name: 'Mike\'s Pastry', city: 'Boston' }
  ],
  'Michigan': [
    { name: 'Zingerman\'s Delicatessen', city: 'Ann Arbor' },
    { name: 'Slows Bar BQ', city: 'Detroit' },
    { name: 'American Coney Island', city: 'Detroit' }
  ],
  'Minnesota': [
    { name: 'Matt\'s Bar', city: 'Minneapolis' },
    { name: 'Mickey\'s Dining Car', city: 'St. Paul' },
    { name: 'Alma', city: 'Minneapolis' }
  ],
  'Mississippi': [
    { name: 'Doe\'s Eat Place', city: 'Greenville' },
    { name: 'The Biscuit Shop', city: 'Starkville' },
    { name: 'Mary Mahoney\'s Old French House', city: 'Biloxi' }
  ],
  'Missouri': [
    { name: 'Arthur Bryant\'s Barbeque', city: 'Kansas City' },
    { name: 'Pappy\'s Smokehouse', city: 'St. Louis' },
    { name: 'Ted Drewes Frozen Custard', city: 'St. Louis' }
  ],
  'Montana': [
    { name: 'Sir Scott\'s Oasis', city: 'Manhattan' },
    { name: 'Cafe Regis', city: 'Red Lodge' },
    { name: 'The Walkers Grill', city: 'Billings' }
  ],
  'Nebraska': [
    { name: 'The Drover', city: 'Omaha' },
    { name: 'Runza', city: 'Lincoln' },
    { name: 'Gorat\'s Steakhouse', city: 'Omaha' }
  ],
  'Nevada': [
    { name: 'Golden Steer Steakhouse', city: 'Las Vegas' },
    { name: 'Peppermill Restaurant & Fireside Lounge', city: 'Las Vegas' },
    { name: 'Louis\' Basque Corner', city: 'Reno' }
  ],
  'New Hampshire': [
    { name: 'Polly\'s Pancake Parlor', city: 'Sugar Hill' },
    { name: 'The Red Arrow Diner', city: 'Manchester' },
    { name: 'Hart\'s Turkey Farm', city: 'Meredith' }
  ],
  'New Jersey': [
    { name: 'Tops Diner', city: 'East Newark' },
    { name: 'White House Sub Shop', city: 'Atlantic City' },
    { name: 'Hiram\'s Roadstand', city: 'Fort Lee' }
  ],
  'New Mexico': [
    { name: 'The Shed', city: 'Santa Fe' },
    { name: 'Frontier Restaurant', city: 'Albuquerque' },
    { name: 'El Pinto', city: 'Albuquerque' }
  ],
  'New York': [
    { name: 'Katz\'s Delicatessen', city: 'New York' },
    { name: 'Peter Luger Steak House', city: 'Brooklyn' },
    { name: 'Le Bernardin', city: 'New York' }
  ],
  'North Carolina': [
    { name: 'Skylight Inn BBQ', city: 'Ayden' },
    { name: 'Lexington Barbecue', city: 'Lexington' },
    { name: 'Biltmore Estate Dining', city: 'Asheville' }
  ],
  'North Dakota': [
    { name: 'Kroll\'s Diner', city: 'Bismarck' },
    { name: 'Toasted Frog', city: 'Fargo' },
    { name: 'Peacock Alley American Grill & Bar', city: 'Bismarck' }
  ],
  'Ohio': [
    { name: 'The Thurman Cafe', city: 'Columbus' },
    { name: 'Skyline Chili', city: 'Cincinnati' },
    { name: 'Melt Bar and Grilled', city: 'Cleveland' }
  ],
  'Oklahoma': [
    { name: 'Cattlemen\'s Steakhouse', city: 'Oklahoma City' },
    { name: 'Nic\'s Grill', city: 'Oklahoma City' },
    { name: 'Burn Co. Barbeque', city: 'Tulsa' }
  ],
  'Oregon': [
    { name: 'Jake\'s Famous Crawfish', city: 'Portland' },
    { name: 'Voodoo Doughnut', city: 'Portland' },
    { name: 'Pok Pok', city: 'Portland' }
  ],
  'Pennsylvania': [
    { name: 'Zahav', city: 'Philadelphia' },
    { name: 'Pat\'s King of Steaks', city: 'Philadelphia' },
    { name: 'Primanti Brothers', city: 'Pittsburgh' }
  ],
  'Rhode Island': [
    { name: 'White Horse Tavern', city: 'Newport' },
    { name: 'Al Forno', city: 'Providence' },
    { name: 'Olneyville New York System', city: 'Providence' }
  ],
  'South Carolina': [
    { name: 'Husk', city: 'Charleston' },
    { name: 'Bowens Island Restaurant', city: 'Charleston' },
    { name: 'FIG', city: 'Charleston' }
  ],
  'South Dakota': [
    { name: 'Wall Drug', city: 'Wall' },
    { name: 'Minervas', city: 'Sioux Falls' },
    { name: 'Alpine Inn', city: 'Hill City' }
  ],
  'Tennessee': [
    { name: 'Prince\'s Hot Chicken Shack', city: 'Nashville' },
    { name: 'Central BBQ', city: 'Memphis' },
    { name: 'The Loveless Cafe', city: 'Nashville' }
  ],
  'Texas': [
    { name: 'The Salt Lick BBQ', city: 'Driftwood' },
    { name: 'Franklin Barbecue', city: 'Austin' },
    { name: 'Pecan Lodge', city: 'Dallas' }
  ],
  'Utah': [
    { name: 'Red Iguana', city: 'Salt Lake City' },
    { name: 'Hell\'s Backbone Grill', city: 'Boulder' },
    { name: 'Ruth\'s Diner', city: 'Salt Lake City' }
  ],
  'Vermont': [
    { name: 'Hen of the Wood', city: 'Waterbury' },
    { name: 'The Farmhouse Tap & Grill', city: 'Burlington' },
    { name: 'Al\'s French Frys', city: 'South Burlington' }
  ],
  'Virginia': [
    { name: 'The Inn at Little Washington', city: 'Washington' },
    { name: 'L\'Opossum', city: 'Richmond' },
    { name: 'The Virginian Restaurant', city: 'Lynchburg' }
  ],
  'Washington': [
    { name: 'Canlis', city: 'Seattle' },
    { name: 'Pike Place Chowder', city: 'Seattle' },
    { name: 'The Walrus and the Carpenter', city: 'Seattle' }
  ],
  'West Virginia': [
    { name: 'Jim\'s Steak and Spaghetti', city: 'Huntington' },
    { name: 'Hillbilly Hot Dogs', city: 'Lesage' },
    { name: 'The Greenbrier', city: 'White Sulphur Springs' }
  ],
  'Wisconsin': [
    { name: 'Mader\'s Restaurant', city: 'Milwaukee' },
    { name: 'The Old Fashioned', city: 'Madison' },
    { name: 'Culver\'s', city: 'Sauk City' }
  ],
  'Wyoming': [
    { name: 'The Irma Hotel', city: 'Cody' },
    { name: 'Snake River Grill', city: 'Jackson' },
    { name: 'Vee Bar Guest Ranch', city: 'Laramie' }
  ]
};

// ===== WIKIPEDIA IMAGE FETCHER =====
// Cache fetched images to avoid repeat API calls
const imageCache = {};

async function fetchWikiImage(articleTitle) {
  if (imageCache[articleTitle]) return imageCache[articleTitle];

  try {
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(articleTitle)}`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();

    // Get the original (full-size) image for lightbox, and thumbnail for card
    const thumb = data.thumbnail?.source || null;
    const full = data.originalimage?.source || thumb;

    if (thumb) {
      imageCache[articleTitle] = { thumb, full };
      return { thumb, full };
    }
  } catch (e) {
    // Silently fail — we'll show emoji fallback
  }
  return null;
}

// ===== GLOBALS =====
let svg, projection, pathGenerator, statesData;
let isAnimating = false;

// ===== INIT =====
async function init() {
  // Configure Lightbox2
  if (typeof lightbox !== 'undefined') {
    lightbox.option({
      resizeDuration: 300,
      wrapAround: true,
      disableScrolling: true,
      fadeDuration: 200
    });
  }

  const mapContainer = document.getElementById('map-container');
  const width = mapContainer.clientWidth;
  const height = mapContainer.clientHeight || 600;

  svg = d3.select('#map')
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('preserveAspectRatio', 'xMidYMid meet');

  // Projection — Albers USA (good for showing Alaska & Hawaii)
  projection = d3.geoAlbersUsa()
    .fitSize([width * 0.95, height * 0.9], { type: 'Sphere' });

  pathGenerator = d3.geoPath().projection(projection);

  // Fetch US topology
  const response = await fetch(US_TOPO_URL);
  const us = await response.json();
  statesData = topojson.feature(us, us.objects.states).features;

  // Adjust projection to fit the states
  projection.fitSize([width * 0.95, height * 0.9], {
    type: 'FeatureCollection',
    features: statesData
  });

  // Center the map
  const [cx, cy] = [width * 0.025, height * 0.05];
  projection.translate([projection.translate()[0] + cx, projection.translate()[1] + cy]);

  // Draw states
  svg.selectAll('.state')
    .data(statesData)
    .enter()
    .append('path')
    .attr('class', 'state')
    .attr('d', pathGenerator)
    .attr('data-id', d => d.id);

  // Bind events
  document.getElementById('throw-btn').addEventListener('click', throwDart);
  document.getElementById('reset-btn').addEventListener('click', reset);

  // Click on a state to peek at its info (no dart, just tooltip)
  svg.selectAll('.state')
    .on('click', function (event, d) {
      if (isAnimating) return;
      event.stopPropagation();

      const fips = String(d.id).padStart(2, '0');
      const stateName = STATE_NAMES[fips];
      if (!stateName) return;

      // Highlight this state
      svg.selectAll('.state').classed('peek', false);
      d3.select(this).classed('peek', true);

      // Position tooltip near click using CTM
      const mapEl = document.getElementById('map');
      const container = document.getElementById('map-container');
      const containerRect = container.getBoundingClientRect();
      const ctm = mapEl.getScreenCTM();

      // Use the centroid of the state for tooltip position
      const centroid = pathGenerator.centroid(d);
      const tipX = ctm.a * centroid[0] + ctm.c * centroid[1] + ctm.e - containerRect.left;
      const tipY = ctm.b * centroid[0] + ctm.d * centroid[1] + ctm.f - containerRect.top;

      const tooltip = document.getElementById('state-tooltip');
      tooltip.querySelector('.tooltip-name').textContent = stateName;
      tooltip.querySelector('.tooltip-desc').textContent =
        STATE_TAGLINES[stateName] || '';

      tooltip.style.left = tipX + 'px';
      tooltip.style.top = tipY + 'px';
      tooltip.classList.remove('hidden');
      // Force reflow then show
      void tooltip.offsetHeight;
      tooltip.classList.add('show');
    });

  // Click outside to dismiss tooltip
  document.addEventListener('click', () => {
    hideTooltip();
  });
}

// ===== RANDOM POINT INSIDE US =====
function getRandomPointInUS() {
  // Pick a random state — hybrid weighting: sqrt(area)
  // Big states are still more likely, but small states (Hawaii, RI) get a fair chance
  // Filter out features with non-finite bounds (territories outside Albers USA projection)
  const bounds = statesData
    .map(s => {
      const b = pathGenerator.bounds(s);
      const w = b[1][0] - b[0][0];
      const h = b[1][1] - b[0][1];
      const area = w * h;
      const weight = (isFinite(area) && area > 0) ? Math.sqrt(area) : 0;
      return { state: s, bounds: b, area, weight };
    })
    .filter(b => b.weight > 0);

  const totalWeight = bounds.reduce((sum, b) => sum + b.weight, 0);
  let r = Math.random() * totalWeight;
  let chosen = bounds[0];

  for (const b of bounds) {
    r -= b.weight;
    if (r <= 0) {
      chosen = b;
      break;
    }
  }

  // Random point within the bounding box, retry until it's INSIDE the state
  const [[x0, y0], [x1, y1]] = chosen.bounds;
  let point, geo;
  let found = false;

  for (let i = 0; i < 1000; i++) {
    const px = x0 + Math.random() * (x1 - x0);
    const py = y0 + Math.random() * (y1 - y0);
    geo = projection.invert([px, py]);
    if (geo && d3.geoContains(chosen.state, geo)) {
      point = [px, py];
      found = true;
      break;
    }
  }

  // Fallback: use the geographic centroid projected to screen coords
  if (!found) {
    const centroid = d3.geoCentroid(chosen.state);
    const projected = projection(centroid);
    point = projected || [x0 + (x1 - x0) / 2, y0 + (y1 - y0) / 2];
    geo = centroid;
  }

  const fips = String(chosen.state.id).padStart(2, '0');
  const stateName = STATE_NAMES[fips] || 'Unknown';

  return {
    x: point[0],
    y: point[1],
    lat: geo ? geo[1].toFixed(4) : '??',
    lng: geo ? geo[0].toFixed(4) : '??',
    state: stateName,
    fips: chosen.state.id
  };
}

// ===== ANIMATE DART FLIGHT (parabolic arc) =====
function animateDartFlight(startX, startY, endX, endY, duration) {
  return new Promise(resolve => {
    const projectile = document.getElementById('dart-projectile');
    const trail = projectile.querySelector('.projectile-trail');
    projectile.classList.remove('hidden');

    const dx = endX - startX;
    const dy = endY - startY;
    // Arc height — higher arc for longer distances
    const dist = Math.sqrt(dx * dx + dy * dy);
    const arcHeight = Math.min(dist * 0.5, 250);

    const startTime = performance.now();

    function frame(now) {
      const elapsed = now - startTime;
      // Ease-in-out progress
      let t = Math.min(elapsed / duration, 1);
      const ease = t < 0.5
        ? 2 * t * t
        : 1 - Math.pow(-2 * t + 2, 2) / 2;

      // Parabolic arc: x is linear, y has arc offset
      const x = startX + dx * ease;
      const arcOffset = -4 * arcHeight * ease * (1 - ease);
      const y = startY + dy * ease + arcOffset;

      projectile.style.left = x + 'px';
      projectile.style.top = y + 'px';

      // Rotate trail to face the direction of travel
      const prevT = Math.max(ease - 0.02, 0);
      const prevX = startX + dx * prevT;
      const prevArc = -4 * arcHeight * prevT * (1 - prevT);
      const prevY = startY + dy * prevT + prevArc;
      const angle = Math.atan2(y - prevY, x - prevX) * (180 / Math.PI);
      trail.style.transform = `rotate(${angle + 180}deg)`;

      // Scale down as it approaches (perspective effect)
      const scale = 1 - ease * 0.3;
      projectile.querySelector('.projectile-body').style.transform = `scale(${scale})`;

      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        projectile.classList.add('hidden');
        resolve();
      }
    }

    requestAnimationFrame(frame);
  });
}

// ===== THROW DART =====
async function throwDart() {
  if (isAnimating) return;
  isAnimating = true;

  const btn = document.getElementById('throw-btn');
  btn.classList.add('throwing');

  // Reset previous
  hideResult();
  hideTooltip();
  clearDart();
  svg.selectAll('.state').classed('hit', false);

  // Get random destination
  const dest = getRandomPointInUS();

  // Calculate target screen position using SVG's CTM
  // This correctly handles preserveAspectRatio letterboxing
  const mapEl = document.getElementById('map');
  const container = document.getElementById('map-container');
  const containerRect = container.getBoundingClientRect();

  const ctm = mapEl.getScreenCTM();
  // Transform viewBox coords → viewport coords
  const targetVX = ctm.a * dest.x + ctm.c * dest.y + ctm.e;
  const targetVY = ctm.b * dest.x + ctm.d * dest.y + ctm.f;

  // Container-relative coords (for absolutely positioned elements inside container)
  const screenX = targetVX - containerRect.left;
  const screenY = targetVY - containerRect.top;

  // Get button center position (viewport coords for fixed positioning)
  const btnRect = btn.getBoundingClientRect();
  const btnCX = btnRect.left + btnRect.width / 2;
  const btnCY = btnRect.top + btnRect.height / 2;

  // Fly the dart from button to target
  await animateDartFlight(btnCX, btnCY, targetVX, targetVY, 700);

  // Wobble on impact
  mapEl.classList.add('map-spin');

  // Flash effect at impact
  const flash = document.createElement('div');
  flash.className = 'dart-flash';
  flash.style.left = screenX + 'px';
  flash.style.top = screenY + 'px';
  container.appendChild(flash);
  setTimeout(() => flash.remove(), 700);

  // Show dart marker at landing spot
  const marker = document.getElementById('dart-marker');
  marker.style.left = screenX + 'px';
  marker.style.top = screenY + 'px';
  marker.classList.remove('hidden');

  // Confetti burst from dart landing position
  if (typeof confetti === 'function') {
    const rect = container.getBoundingClientRect();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: {
        x: (rect.left + screenX) / window.innerWidth,
        y: (rect.top + screenY) / window.innerHeight
      },
      colors: ['#00e5ff', '#7c4dff', '#ff3d71', '#e0e0f0'],
      gravity: 0.8,
      scalar: 0.9,
      disableForReducedMotion: true
    });
  }

  // Highlight state
  svg.selectAll('.state')
    .filter(d => d.id === dest.fips)
    .classed('hit', true);

  // Remove wobble
  setTimeout(() => mapEl.classList.remove('map-spin'), 800);

  // Show result card after a beat
  await sleep(600);
  showResult(dest, screenX, screenY);

  btn.classList.remove('throwing');
  isAnimating = false;
}

// ===== UI HELPERS =====
function showResult(dest, pinX, pinY) {
  document.getElementById('result-state').textContent = dest.state;
  document.getElementById('result-lat').textContent = `${dest.lat}°N`;
  document.getElementById('result-lng').textContent = `${Math.abs(parseFloat(dest.lng)).toFixed(4)}°W`;
  document.getElementById('result-place').textContent =
    STATE_TAGLINES[dest.state] || 'Adventure awaits in the heartland!';

  // --- Restaurant side card (left) ---
  const restaurants = STATE_RESTAURANTS[dest.state];
  const restSection = document.getElementById('restaurant-section');
  const restList = document.getElementById('restaurant-list');
  restList.innerHTML = '';
  if (restaurants && restaurants.length) {
    restaurants.forEach((r, i) => {
      const query = encodeURIComponent(`${r.name} ${r.city}`);
      const url = `https://www.google.com/maps/search/?api=1&query=${query}`;
      const item = document.createElement('a');
      item.className = 'restaurant-item';
      item.href = url;
      item.target = '_blank';
      item.rel = 'noopener noreferrer';
      item.innerHTML = `<span class="restaurant-rank">${i + 1}</span>`
        + `<div class="restaurant-item-info">`
        + `<span class="restaurant-item-name">${r.name}</span>`
        + `<span class="restaurant-item-city">${r.city}</span>`
        + `</div>`;
      restList.appendChild(item);
    });
  }

  // --- Attraction side card (right) ---
  const attraction = STATE_ATTRACTIONS[dest.state];
  const attrThumb = document.getElementById('attraction-thumb');
  const attrLink = document.getElementById('attraction-link');
  const sideAttr = document.getElementById('side-attraction');
  attrThumb.classList.remove('has-image');
  attrThumb.querySelectorAll('img').forEach(el => el.remove());

  if (attraction) {
    document.getElementById('attraction-name').textContent = attraction.name;
    attrLink.setAttribute('data-title', attraction.name);

    if (attraction.wiki) {
      fetchWikiImage(attraction.wiki).then(img => {
        if (img) {
          const imgEl = document.createElement('img');
          imgEl.src = img.thumb;
          imgEl.alt = attraction.name;
          attrThumb.appendChild(imgEl);
          attrThumb.classList.add('has-image');
          attrLink.href = img.full;
        }
      });
    }
  }

  // --- Position speech bubble ---
  const card = document.getElementById('result-card');
  const container = document.getElementById('map-container');
  const cardW = window.innerWidth <= 600 ? 220 : 260;
  const gap = 20;

  card.classList.remove('arrow-down', 'arrow-up', 'hidden');

  const spaceAbove = pinY;
  const placeAbove = spaceAbove > 200;

  let left = pinX - cardW / 2;
  left = Math.max(8, Math.min(left, container.clientWidth - cardW - 8));

  if (placeAbove) {
    card.style.visibility = 'hidden';
    card.style.left = left + 'px';
    card.style.top = '0px';
    card.style.display = 'block';
    void card.offsetHeight;
    const cardH = card.offsetHeight;
    card.style.top = (pinY - cardH - gap) + 'px';
    card.style.visibility = '';
    card.classList.add('arrow-down');
  } else {
    card.style.left = left + 'px';
    card.style.top = (pinY + gap) + 'px';
    card.classList.add('arrow-up');
  }

  void card.offsetHeight;
  card.classList.add('show');

  // --- Position side cards centered between map edge and window edge ---
  if (window.innerWidth > 600) {
    const containerW = container.clientWidth;
    const viewportW = window.innerWidth;
    const sideGap = (viewportW - containerW) / 2; // space on each side of map
    const sideCardW = 320; // match CSS
    const baseOffset = (sideGap / 2) + (sideCardW / 2);

    // 個別オフセット（正の値で地図寄り）
    const restNudge = 70;   // 大きいほど地図寄り（内側）
    const attrNudge = 70;   // 大きいほど地図寄り（内側）

    restSection.style.left = -(baseOffset - restNudge) + 'px';
    restSection.style.right = '';
    sideAttr.style.right = -(baseOffset - attrNudge) + 'px';
    sideAttr.style.left = '';
  } else {
    // モバイル: インラインスタイルをクリアしてCSSに任せる
    restSection.style.left = '';
    restSection.style.right = '';
    sideAttr.style.left = '';
    sideAttr.style.right = '';
  }

  restSection.classList.remove('hidden');
  sideAttr.classList.remove('hidden');
  setTimeout(() => {
    restSection.classList.add('show');
    sideAttr.classList.add('show');
  }, 300);
}

function hideResult() {
  const card = document.getElementById('result-card');
  card.classList.remove('show', 'arrow-down', 'arrow-up');
  card.classList.add('hidden');

  const sideAttr = document.getElementById('side-attraction');
  sideAttr.classList.remove('show');
  sideAttr.classList.add('hidden');

  const restSection = document.getElementById('restaurant-section');
  restSection.classList.remove('show');
  restSection.classList.add('hidden');
}

function clearDart() {
  document.getElementById('dart-marker').classList.add('hidden');
}

function hideTooltip() {
  const tooltip = document.getElementById('state-tooltip');
  tooltip.classList.remove('show');
  tooltip.classList.add('hidden');
  svg.selectAll('.state').classed('peek', false);
}

function reset() {
  hideResult();
  hideTooltip();
  clearDart();
  svg.selectAll('.state').classed('hit', false);
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ===== START =====
document.addEventListener('DOMContentLoaded', init);
