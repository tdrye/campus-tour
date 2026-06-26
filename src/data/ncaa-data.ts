import type { NcaaInfo } from '@/lib/types';

const FBS_SPORTS = ['Football (FBS)', "Men's Basketball", "Women's Basketball", 'Baseball', 'Softball', "Men's Soccer", "Women's Soccer", 'Tennis', 'Golf', 'Track & Field', 'Cross Country', 'Swimming & Diving', 'Volleyball'];
const FCS_SPORTS = ['Football (FCS)', "Men's Basketball", "Women's Basketball", 'Baseball', 'Softball', "Women's Soccer", 'Tennis', 'Golf', 'Track & Field', 'Cross Country', 'Volleyball'];
const NO_FB_SPORTS = ["Men's Basketball", "Women's Basketball", 'Baseball', 'Softball', "Men's Soccer", "Women's Soccer", 'Tennis', 'Golf', 'Track & Field', 'Cross Country', 'Swimming & Diving', 'Volleyball'];
const D2_SPORTS = ["Men's Basketball", "Women's Basketball", 'Football', 'Baseball', 'Softball', 'Soccer', 'Track & Field', 'Cross Country', 'Volleyball'];
const D3_SPORTS = ["Men's Basketball", "Women's Basketball", 'Baseball', 'Softball', 'Soccer', 'Tennis', 'Track & Field', 'Cross Country', 'Volleyball', 'Swimming'];

type NcaaMap = Record<string, NcaaInfo>;

// Keys are normalized school names (lowercase, simplified) for fuzzy matching
export const NCAA_DATA: NcaaMap = {
  // ─── SEC ───────────────────────────────────────────────────────────────
  'university of alabama': { division: 'Division I', subdivision: 'FBS', conference: 'Southeastern Conference (SEC)', sports: [...FBS_SPORTS, 'Gymnastics', 'Rowing', 'Rifle', 'Equestrian'] },
  'university of arkansas': { division: 'Division I', subdivision: 'FBS', conference: 'Southeastern Conference (SEC)', sports: [...FBS_SPORTS, 'Gymnastics', 'Rowing', 'Equestrian'] },
  'auburn university': { division: 'Division I', subdivision: 'FBS', conference: 'Southeastern Conference (SEC)', sports: [...FBS_SPORTS, 'Gymnastics', 'Equestrian', 'Rowing'] },
  'university of florida': { division: 'Division I', subdivision: 'FBS', conference: 'Southeastern Conference (SEC)', sports: [...FBS_SPORTS, 'Gymnastics', 'Lacrosse', 'Rowing'] },
  'university of georgia': { division: 'Division I', subdivision: 'FBS', conference: 'Southeastern Conference (SEC)', sports: [...FBS_SPORTS, 'Gymnastics', 'Equestrian', 'Rowing'] },
  'university of kentucky': { division: 'Division I', subdivision: 'FBS', conference: 'Southeastern Conference (SEC)', sports: [...FBS_SPORTS, 'Gymnastics', 'Rifle', 'Rowing'] },
  'louisiana state university and agricultural & mechanical college': { division: 'Division I', subdivision: 'FBS', conference: 'Southeastern Conference (SEC)', sports: [...FBS_SPORTS, 'Gymnastics', 'Rowing'] },
  'mississippi state university': { division: 'Division I', subdivision: 'FBS', conference: 'Southeastern Conference (SEC)', sports: FBS_SPORTS },
  'university of mississippi': { division: 'Division I', subdivision: 'FBS', conference: 'Southeastern Conference (SEC)', sports: [...FBS_SPORTS, 'Rowing'] },
  'university of missouri-columbia': { division: 'Division I', subdivision: 'FBS', conference: 'Southeastern Conference (SEC)', sports: [...FBS_SPORTS, 'Gymnastics', 'Rowing', 'Wrestling'] },
  'university of south carolina-columbia': { division: 'Division I', subdivision: 'FBS', conference: 'Southeastern Conference (SEC)', sports: [...FBS_SPORTS, 'Equestrian', 'Rowing'] },
  'university of tennessee': { division: 'Division I', subdivision: 'FBS', conference: 'Southeastern Conference (SEC)', sports: [...FBS_SPORTS, 'Gymnastics', 'Rowing'] },
  'texas a & m university-college station': { division: 'Division I', subdivision: 'FBS', conference: 'Southeastern Conference (SEC)', sports: [...FBS_SPORTS, 'Equestrian', 'Rowing'] },
  'vanderbilt university': { division: 'Division I', subdivision: 'FBS', conference: 'Southeastern Conference (SEC)', sports: FBS_SPORTS },
  'the university of texas at austin': { division: 'Division I', subdivision: 'FBS', conference: 'Southeastern Conference (SEC)', sports: [...FBS_SPORTS, 'Gymnastics', 'Rowing', 'Volleyball', 'Softball'] },
  'university of oklahoma': { division: 'Division I', subdivision: 'FBS', conference: 'Southeastern Conference (SEC)', sports: [...FBS_SPORTS, 'Gymnastics', 'Rowing', 'Wrestling'] },

  // ─── Big Ten ───────────────────────────────────────────────────────────
  'university of illinois urbana-champaign': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: [...FBS_SPORTS, 'Wrestling', 'Gymnastics'] },
  'indiana university-bloomington': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: FBS_SPORTS },
  'university of iowa': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: [...FBS_SPORTS, 'Wrestling', 'Gymnastics', 'Rowing'] },
  'university of maryland-college park': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: [...FBS_SPORTS, 'Lacrosse', 'Wrestling'] },
  'university of michigan-ann arbor': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: [...FBS_SPORTS, 'Wrestling', 'Gymnastics', 'Rowing'] },
  'michigan state university': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: [...FBS_SPORTS, 'Wrestling'] },
  'university of minnesota-twin cities': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: [...FBS_SPORTS, 'Wrestling', 'Gymnastics', 'Rowing'] },
  'university of nebraska-lincoln': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: [...FBS_SPORTS, 'Wrestling', 'Gymnastics', 'Rowing', 'Rifle'] },
  'northwestern university': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: [...FBS_SPORTS, 'Wrestling', 'Rowing', 'Lacrosse'] },
  'ohio state university-main campus': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: [...FBS_SPORTS, 'Wrestling', 'Gymnastics', 'Rowing', 'Lacrosse', 'Rifle', 'Ice Hockey', 'Field Hockey'] },
  'pennsylvania state university-main campus': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: [...FBS_SPORTS, 'Wrestling', 'Gymnastics', 'Rowing', 'Fencing', 'Volleyball'] },
  'purdue university-main campus': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: [...FBS_SPORTS, 'Wrestling', 'Rowing'] },
  'rutgers university-new brunswick': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: [...FBS_SPORTS, 'Wrestling', 'Rowing', 'Lacrosse', 'Field Hockey', 'Gymnastics'] },
  'university of wisconsin-madison': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: [...FBS_SPORTS, 'Wrestling', 'Rowing', 'Ice Hockey'] },
  'university of oregon': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: [...FBS_SPORTS, 'Wrestling', 'Rowing', 'Lacrosse'] },
  'university of washington': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: [...FBS_SPORTS, 'Rowing', 'Gymnastics'] },
  'university of california-los angeles': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: [...FBS_SPORTS, 'Gymnastics', 'Water Polo', 'Rowing', 'Lacrosse', 'Sand Volleyball'] },
  'university of southern california': { division: 'Division I', subdivision: 'FBS', conference: 'Big Ten Conference', sports: [...FBS_SPORTS, 'Gymnastics', 'Water Polo', 'Rowing', 'Lacrosse'] },

  // ─── Big 12 ────────────────────────────────────────────────────────────
  'university of arizona': { division: 'Division I', subdivision: 'FBS', conference: 'Big 12 Conference', sports: [...FBS_SPORTS, 'Gymnastics', 'Swimming & Diving'] },
  'arizona state university-tempe': { division: 'Division I', subdivision: 'FBS', conference: 'Big 12 Conference', sports: [...FBS_SPORTS, 'Wrestling', 'Gymnastics', 'Swimming & Diving'] },
  'baylor university': { division: 'Division I', subdivision: 'FBS', conference: 'Big 12 Conference', sports: FBS_SPORTS },
  'brigham young university': { division: 'Division I', subdivision: 'FBS', conference: 'Big 12 Conference', sports: FBS_SPORTS },
  'university of cincinnati-main campus': { division: 'Division I', subdivision: 'FBS', conference: 'Big 12 Conference', sports: FBS_SPORTS },
  'university of colorado boulder': { division: 'Division I', subdivision: 'FBS', conference: 'Big 12 Conference', sports: FBS_SPORTS },
  'university of houston': { division: 'Division I', subdivision: 'FBS', conference: 'Big 12 Conference', sports: FBS_SPORTS },
  'iowa state university': { division: 'Division I', subdivision: 'FBS', conference: 'Big 12 Conference', sports: [...FBS_SPORTS, 'Wrestling', 'Gymnastics', 'Rowing'] },
  'university of kansas': { division: 'Division I', subdivision: 'FBS', conference: 'Big 12 Conference', sports: FBS_SPORTS },
  'kansas state university': { division: 'Division I', subdivision: 'FBS', conference: 'Big 12 Conference', sports: FBS_SPORTS },
  'oklahoma state university-main campus': { division: 'Division I', subdivision: 'FBS', conference: 'Big 12 Conference', sports: [...FBS_SPORTS, 'Wrestling', 'Equestrian', 'Rowing'] },
  'texas christian university': { division: 'Division I', subdivision: 'FBS', conference: 'Big 12 Conference', sports: FBS_SPORTS },
  'texas tech university': { division: 'Division I', subdivision: 'FBS', conference: 'Big 12 Conference', sports: FBS_SPORTS },
  'university of central florida': { division: 'Division I', subdivision: 'FBS', conference: 'Big 12 Conference', sports: FBS_SPORTS },
  'university of utah': { division: 'Division I', subdivision: 'FBS', conference: 'Big 12 Conference', sports: [...FBS_SPORTS, 'Gymnastics', 'Rowing'] },
  'west virginia university': { division: 'Division I', subdivision: 'FBS', conference: 'Big 12 Conference', sports: [...FBS_SPORTS, 'Wrestling', 'Rowing', 'Rifle'] },

  // ─── ACC ───────────────────────────────────────────────────────────────
  'boston college': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic Coast Conference (ACC)', sports: [...FBS_SPORTS, 'Ice Hockey', 'Rowing', 'Lacrosse', 'Field Hockey'] },
  'clemson university': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic Coast Conference (ACC)', sports: FBS_SPORTS },
  'duke university': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic Coast Conference (ACC)', sports: [...FBS_SPORTS, 'Lacrosse', 'Field Hockey', 'Wrestling', 'Rowing', 'Fencing'] },
  'florida state university': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic Coast Conference (ACC)', sports: [...FBS_SPORTS, 'Gymnastics', 'Rowing'] },
  'georgia institute of technology-main campus': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic Coast Conference (ACC)', sports: FBS_SPORTS },
  'university of louisville': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic Coast Conference (ACC)', sports: FBS_SPORTS },
  'university of miami': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic Coast Conference (ACC)', sports: [...FBS_SPORTS, 'Rowing'] },
  'university of north carolina at chapel hill': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic Coast Conference (ACC)', sports: [...FBS_SPORTS, 'Lacrosse', 'Field Hockey', 'Rowing', 'Gymnastics', 'Wrestling'] },
  'north carolina state university at raleigh': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic Coast Conference (ACC)', sports: [...FBS_SPORTS, 'Wrestling'] },
  'university of notre dame': { division: 'Division I', subdivision: 'FBS', conference: 'ACC (Other Sports) / Independent (Football)', sports: [...FBS_SPORTS, 'Rowing', 'Ice Hockey', 'Lacrosse', 'Fencing', 'Rifle'] },
  'university of pittsburgh-pittsburgh campus': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic Coast Conference (ACC)', sports: FBS_SPORTS },
  'syracuse university': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic Coast Conference (ACC)', sports: [...FBS_SPORTS, 'Lacrosse', 'Field Hockey', 'Rowing'] },
  'university of virginia-main campus': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic Coast Conference (ACC)', sports: [...FBS_SPORTS, 'Lacrosse', 'Wrestling', 'Field Hockey', 'Rowing', 'Gymnastics'] },
  'virginia polytechnic institute and state university': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic Coast Conference (ACC)', sports: FBS_SPORTS },
  'wake forest university': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic Coast Conference (ACC)', sports: FBS_SPORTS },
  'stanford university': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic Coast Conference (ACC)', sports: [...FBS_SPORTS, 'Rowing', 'Water Polo', 'Gymnastics', 'Lacrosse', 'Field Hockey', 'Wrestling', 'Fencing', 'Sailing', 'Synchronized Swimming', 'Volleyball'] },
  'university of california-berkeley': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic Coast Conference (ACC)', sports: [...FBS_SPORTS, 'Rowing', 'Water Polo', 'Gymnastics', 'Lacrosse', 'Field Hockey'] },
  'southern methodist university': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic Coast Conference (ACC)', sports: FBS_SPORTS },

  // ─── Big East ──────────────────────────────────────────────────────────
  'butler university': { division: 'Division I', subdivision: undefined, conference: 'Big East Conference', sports: NO_FB_SPORTS },
  'creighton university': { division: 'Division I', subdivision: undefined, conference: 'Big East Conference', sports: NO_FB_SPORTS },
  'depaul university': { division: 'Division I', subdivision: undefined, conference: 'Big East Conference', sports: NO_FB_SPORTS },
  'georgetown university': { division: 'Division I', subdivision: undefined, conference: 'Big East Conference', sports: [...NO_FB_SPORTS, 'Sailing', 'Rowing', 'Lacrosse', 'Field Hockey', 'Cross Country'] },
  'marquette university': { division: 'Division I', subdivision: undefined, conference: 'Big East Conference', sports: NO_FB_SPORTS },
  'providence college': { division: 'Division I', subdivision: undefined, conference: 'Big East Conference', sports: NO_FB_SPORTS },
  'seton hall university': { division: 'Division I', subdivision: undefined, conference: 'Big East Conference', sports: NO_FB_SPORTS },
  "st. john's university-new york": { division: 'Division I', subdivision: undefined, conference: 'Big East Conference', sports: NO_FB_SPORTS },
  'university of connecticut': { division: 'Division I', subdivision: 'FBS', conference: 'Big East Conference (Basketball) / Independent (Football)', sports: [...NO_FB_SPORTS, 'Football (FBS)', 'Rowing', 'Field Hockey'] },
  'villanova university': { division: 'Division I', subdivision: undefined, conference: 'Big East Conference', sports: [...NO_FB_SPORTS, 'Football (FCS)'] },
  'xavier university': { division: 'Division I', subdivision: undefined, conference: 'Big East Conference', sports: NO_FB_SPORTS },

  // ─── Ivy League ────────────────────────────────────────────────────────
  'brown university': { division: 'Division I', subdivision: 'FCS', conference: 'Ivy League', sports: [...FCS_SPORTS, 'Rowing', 'Lacrosse', 'Field Hockey', 'Ice Hockey', 'Water Polo', 'Fencing', 'Sailing', 'Squash'] },
  'columbia university in the city of new york': { division: 'Division I', subdivision: 'FCS', conference: 'Ivy League', sports: [...FCS_SPORTS, 'Rowing', 'Fencing', 'Sailing', 'Squash', 'Water Polo', 'Field Hockey', 'Lacrosse', 'Wrestling'] },
  'cornell university': { division: 'Division I', subdivision: 'FCS', conference: 'Ivy League', sports: [...FCS_SPORTS, 'Ice Hockey', 'Rowing', 'Lacrosse', 'Field Hockey', 'Polo', 'Wrestling', 'Fencing', 'Equestrian'] },
  'dartmouth college': { division: 'Division I', subdivision: 'FCS', conference: 'Ivy League', sports: [...FCS_SPORTS, 'Ice Hockey', 'Rowing', 'Lacrosse', 'Sailing', 'Skiing', 'Fencing', 'Squash'] },
  'harvard university': { division: 'Division I', subdivision: 'FCS', conference: 'Ivy League', sports: [...FCS_SPORTS, 'Ice Hockey', 'Rowing', 'Lacrosse', 'Field Hockey', 'Sailing', 'Squash', 'Fencing', 'Polo', 'Skiing', 'Wrestling', 'Water Polo'] },
  'university of pennsylvania': { division: 'Division I', subdivision: 'FCS', conference: 'Ivy League', sports: [...FCS_SPORTS, 'Rowing', 'Lacrosse', 'Field Hockey', 'Fencing', 'Squash', 'Wrestling'] },
  'princeton university': { division: 'Division I', subdivision: 'FCS', conference: 'Ivy League', sports: [...FCS_SPORTS, 'Rowing', 'Lacrosse', 'Field Hockey', 'Ice Hockey', 'Water Polo', 'Fencing', 'Squash', 'Sailing', 'Wrestling'] },
  'yale university': { division: 'Division I', subdivision: 'FCS', conference: 'Ivy League', sports: [...FCS_SPORTS, 'Ice Hockey', 'Rowing', 'Lacrosse', 'Field Hockey', 'Sailing', 'Squash', 'Fencing', 'Wrestling', 'Water Polo', 'Gymnastics'] },

  // ─── Mountain West ─────────────────────────────────────────────────────
  'united states air force academy': { division: 'Division I', subdivision: 'FBS', conference: 'Mountain West Conference', sports: [...FBS_SPORTS, 'Ice Hockey', 'Rifle', 'Lacrosse', 'Volleyball'] },
  'boise state university': { division: 'Division I', subdivision: 'FBS', conference: 'Mountain West Conference', sports: FBS_SPORTS },
  'colorado state university-fort collins': { division: 'Division I', subdivision: 'FBS', conference: 'Mountain West Conference', sports: FBS_SPORTS },
  'california state university-fresno': { division: 'Division I', subdivision: 'FBS', conference: 'Mountain West Conference', sports: FBS_SPORTS },
  'university of hawaii at manoa': { division: 'Division I', subdivision: 'FBS', conference: 'Mountain West Conference', sports: FBS_SPORTS },
  'university of nevada-reno': { division: 'Division I', subdivision: 'FBS', conference: 'Mountain West Conference', sports: FBS_SPORTS },
  'university of new mexico-main campus': { division: 'Division I', subdivision: 'FBS', conference: 'Mountain West Conference', sports: FBS_SPORTS },
  'san diego state university': { division: 'Division I', subdivision: 'FBS', conference: 'Mountain West Conference', sports: FBS_SPORTS },
  'san jose state university': { division: 'Division I', subdivision: 'FBS', conference: 'Mountain West Conference', sports: FBS_SPORTS },
  'university of nevada-las vegas': { division: 'Division I', subdivision: 'FBS', conference: 'Mountain West Conference', sports: FBS_SPORTS },
  'utah state university': { division: 'Division I', subdivision: 'FBS', conference: 'Mountain West Conference', sports: FBS_SPORTS },
  'university of wyoming': { division: 'Division I', subdivision: 'FBS', conference: 'Mountain West Conference', sports: FBS_SPORTS },

  // ─── American Athletic ─────────────────────────────────────────────────
  'east carolina university': { division: 'Division I', subdivision: 'FBS', conference: 'American Athletic Conference', sports: FBS_SPORTS },
  'university of memphis': { division: 'Division I', subdivision: 'FBS', conference: 'American Athletic Conference', sports: FBS_SPORTS },
  'united states naval academy': { division: 'Division I', subdivision: 'FBS', conference: 'American Athletic Conference', sports: [...FBS_SPORTS, 'Rowing', 'Sailing', 'Wrestling'] },
  'university of south florida-main campus': { division: 'Division I', subdivision: 'FBS', conference: 'American Athletic Conference', sports: FBS_SPORTS },
  'temple university': { division: 'Division I', subdivision: 'FBS', conference: 'American Athletic Conference', sports: FBS_SPORTS },
  'tulane university of louisiana': { division: 'Division I', subdivision: 'FBS', conference: 'American Athletic Conference', sports: FBS_SPORTS },
  'university of tulsa': { division: 'Division I', subdivision: 'FBS', conference: 'American Athletic Conference', sports: FBS_SPORTS },
  'university of texas at san antonio': { division: 'Division I', subdivision: 'FBS', conference: 'American Athletic Conference', sports: FBS_SPORTS },
  'rice university': { division: 'Division I', subdivision: 'FBS', conference: 'American Athletic Conference', sports: FBS_SPORTS },
  'florida atlantic university': { division: 'Division I', subdivision: 'FBS', conference: 'American Athletic Conference', sports: FBS_SPORTS },
  'university of north carolina at charlotte': { division: 'Division I', subdivision: 'FBS', conference: 'American Athletic Conference', sports: FBS_SPORTS },

  // ─── Sun Belt ──────────────────────────────────────────────────────────
  'appalachian state university': { division: 'Division I', subdivision: 'FBS', conference: 'Sun Belt Conference', sports: FBS_SPORTS },
  'arkansas state university-main campus': { division: 'Division I', subdivision: 'FBS', conference: 'Sun Belt Conference', sports: FBS_SPORTS },
  'coastal carolina university': { division: 'Division I', subdivision: 'FBS', conference: 'Sun Belt Conference', sports: FBS_SPORTS },
  'georgia southern university': { division: 'Division I', subdivision: 'FBS', conference: 'Sun Belt Conference', sports: FBS_SPORTS },
  'georgia state university': { division: 'Division I', subdivision: 'FBS', conference: 'Sun Belt Conference', sports: FBS_SPORTS },
  'james madison university': { division: 'Division I', subdivision: 'FBS', conference: 'Sun Belt Conference', sports: FBS_SPORTS },
  'university of louisiana at lafayette': { division: 'Division I', subdivision: 'FBS', conference: 'Sun Belt Conference', sports: FBS_SPORTS },
  'marshall university': { division: 'Division I', subdivision: 'FBS', conference: 'Sun Belt Conference', sports: FBS_SPORTS },
  'middle tennessee state university': { division: 'Division I', subdivision: 'FBS', conference: 'Sun Belt Conference', sports: FBS_SPORTS },
  'old dominion university': { division: 'Division I', subdivision: 'FBS', conference: 'Sun Belt Conference', sports: FBS_SPORTS },
  'university of southern mississippi': { division: 'Division I', subdivision: 'FBS', conference: 'Sun Belt Conference', sports: FBS_SPORTS },
  'university of south alabama': { division: 'Division I', subdivision: 'FBS', conference: 'Sun Belt Conference', sports: FBS_SPORTS },
  'texas state university-san marcos': { division: 'Division I', subdivision: 'FBS', conference: 'Sun Belt Conference', sports: FBS_SPORTS },
  'troy university': { division: 'Division I', subdivision: 'FBS', conference: 'Sun Belt Conference', sports: FBS_SPORTS },
  'university of louisiana at monroe': { division: 'Division I', subdivision: 'FBS', conference: 'Sun Belt Conference', sports: FBS_SPORTS },
  'south alabama': { division: 'Division I', subdivision: 'FBS', conference: 'Sun Belt Conference', sports: FBS_SPORTS },

  // ─── MAC ───────────────────────────────────────────────────────────────
  'university of akron-main campus': { division: 'Division I', subdivision: 'FBS', conference: 'Mid-American Conference (MAC)', sports: FBS_SPORTS },
  'ball state university': { division: 'Division I', subdivision: 'FBS', conference: 'Mid-American Conference (MAC)', sports: FBS_SPORTS },
  'bowling green state university-main campus': { division: 'Division I', subdivision: 'FBS', conference: 'Mid-American Conference (MAC)', sports: FBS_SPORTS },
  'suny at buffalo': { division: 'Division I', subdivision: 'FBS', conference: 'Mid-American Conference (MAC)', sports: FBS_SPORTS },
  'central michigan university': { division: 'Division I', subdivision: 'FBS', conference: 'Mid-American Conference (MAC)', sports: FBS_SPORTS },
  'eastern michigan university': { division: 'Division I', subdivision: 'FBS', conference: 'Mid-American Conference (MAC)', sports: FBS_SPORTS },
  'kent state university at kent': { division: 'Division I', subdivision: 'FBS', conference: 'Mid-American Conference (MAC)', sports: FBS_SPORTS },
  'miami university-oxford': { division: 'Division I', subdivision: 'FBS', conference: 'Mid-American Conference (MAC)', sports: FBS_SPORTS },
  'northern illinois university': { division: 'Division I', subdivision: 'FBS', conference: 'Mid-American Conference (MAC)', sports: FBS_SPORTS },
  'ohio university-main campus': { division: 'Division I', subdivision: 'FBS', conference: 'Mid-American Conference (MAC)', sports: FBS_SPORTS },
  'university of toledo': { division: 'Division I', subdivision: 'FBS', conference: 'Mid-American Conference (MAC)', sports: FBS_SPORTS },
  'western michigan university': { division: 'Division I', subdivision: 'FBS', conference: 'Mid-American Conference (MAC)', sports: FBS_SPORTS },

  // ─── Notable FCS ───────────────────────────────────────────────────────
  'north dakota state university-main campus': { division: 'Division I', subdivision: 'FCS', conference: 'Missouri Valley Football Conference (MVFC)', sports: FCS_SPORTS },
  'university of montana': { division: 'Division I', subdivision: 'FCS', conference: 'Big Sky Conference', sports: FCS_SPORTS },
  'eastern washington university': { division: 'Division I', subdivision: 'FCS', conference: 'Big Sky Conference', sports: FCS_SPORTS },
  'university of richmond': { division: 'Division I', subdivision: 'FCS', conference: 'Colonial Athletic Association (CAA)', sports: [...FCS_SPORTS, 'Rowing', 'Lacrosse', 'Field Hockey'] },
  'lehigh university': { division: 'Division I', subdivision: 'FCS', conference: 'Patriot League', sports: [...FCS_SPORTS, 'Wrestling', 'Rowing', 'Lacrosse', 'Field Hockey'] },
  'united states military academy': { division: 'Division I', subdivision: 'FBS', conference: 'American Athletic Conference / Independent (Football)', sports: [...FBS_SPORTS, 'Wrestling', 'Rifle', 'Lacrosse', 'Gymnastics'] },
  'colgate university': { division: 'Division I', subdivision: 'FCS', conference: 'Patriot League', sports: FCS_SPORTS },

  // ─── Notable No-Football D-I ───────────────────────────────────────────
  'gonzaga university': { division: 'Division I', subdivision: undefined, conference: 'West Coast Conference (WCC)', sports: NO_FB_SPORTS },
  'saint marys college of california': { division: 'Division I', subdivision: undefined, conference: 'West Coast Conference (WCC)', sports: NO_FB_SPORTS },
  'pepperdine university': { division: 'Division I', subdivision: undefined, conference: 'West Coast Conference (WCC)', sports: NO_FB_SPORTS },
  'university of san diego': { division: 'Division I', subdivision: undefined, conference: 'West Coast Conference (WCC)', sports: NO_FB_SPORTS },
  'university of san francisco': { division: 'Division I', subdivision: undefined, conference: 'West Coast Conference (WCC)', sports: NO_FB_SPORTS },
  'loyola marymount university': { division: 'Division I', subdivision: undefined, conference: 'West Coast Conference (WCC)', sports: NO_FB_SPORTS },
  'santa clara university': { division: 'Division I', subdivision: undefined, conference: 'West Coast Conference (WCC)', sports: NO_FB_SPORTS },
  'boston university': { division: 'Division I', subdivision: undefined, conference: 'Patriot League', sports: [...NO_FB_SPORTS, 'Ice Hockey', 'Rowing', 'Lacrosse', 'Field Hockey'] },
  'university of denver': { division: 'Division I', subdivision: undefined, conference: 'Summit League', sports: [...NO_FB_SPORTS, 'Lacrosse', 'Ice Hockey', 'Gymnastics', 'Skiing'] },
  'drexel university': { division: 'Division I', subdivision: undefined, conference: 'Colonial Athletic Association (CAA)', sports: NO_FB_SPORTS },
  'fordham university': { division: 'Division I', subdivision: 'FCS', conference: 'Patriot League', sports: [...FCS_SPORTS, 'Rowing', 'Lacrosse', 'Fencing', 'Wrestling'] },
  'university of rhode island': { division: 'Division I', subdivision: 'FCS', conference: 'Colonial Athletic Association (CAA)', sports: FCS_SPORTS },
  'college of william and mary': { division: 'Division I', subdivision: 'FCS', conference: 'Colonial Athletic Association (CAA)', sports: [...FCS_SPORTS, 'Field Hockey', 'Lacrosse', 'Gymnastics'] },
  'towson university': { division: 'Division I', subdivision: 'FCS', conference: 'Colonial Athletic Association (CAA)', sports: FCS_SPORTS },
  'hofstra university': { division: 'Division I', subdivision: undefined, conference: 'Colonial Athletic Association (CAA)', sports: NO_FB_SPORTS },
  'university of dayton': { division: 'Division I', subdivision: undefined, conference: 'Atlantic 10 Conference', sports: NO_FB_SPORTS },
  'davidson college': { division: 'Division I', subdivision: undefined, conference: 'Atlantic 10 Conference', sports: NO_FB_SPORTS },
  'george washington university': { division: 'Division I', subdivision: undefined, conference: 'Atlantic 10 Conference', sports: NO_FB_SPORTS },
  'saint louis university': { division: 'Division I', subdivision: undefined, conference: 'Atlantic 10 Conference', sports: NO_FB_SPORTS },
  'virginia commonwealth university': { division: 'Division I', subdivision: undefined, conference: 'Atlantic 10 Conference', sports: NO_FB_SPORTS },
  'university of massachusetts-amherst': { division: 'Division I', subdivision: 'FBS', conference: 'Atlantic 10 Conference (Basketball) / Independent (Football)', sports: [...FCS_SPORTS, 'Rowing', 'Lacrosse', 'Field Hockey'] },
  'loyola university chicago': { division: 'Division I', subdivision: undefined, conference: 'Missouri Valley Conference', sports: NO_FB_SPORTS },
  'drake university': { division: 'Division I', subdivision: 'FCS', conference: 'Missouri Valley Conference', sports: FCS_SPORTS },
  'illinois state university': { division: 'Division I', subdivision: 'FCS', conference: 'Missouri Valley Conference', sports: FCS_SPORTS },
  'university of northern iowa': { division: 'Division I', subdivision: 'FCS', conference: 'Missouri Valley Conference', sports: FCS_SPORTS },
  'southern illinois university carbondale': { division: 'Division I', subdivision: 'FCS', conference: 'Missouri Valley Conference', sports: FCS_SPORTS },
  'indiana state university': { division: 'Division I', subdivision: 'FCS', conference: 'Missouri Valley Conference', sports: FCS_SPORTS },
  'youngstown state university': { division: 'Division I', subdivision: 'FCS', conference: 'Missouri Valley Conference', sports: FCS_SPORTS },

  // ─── Notable Division II ────────────────────────────────────────────────
  'university of central missouri': { division: 'Division II', subdivision: undefined, conference: 'Mid-America Intercollegiate Athletics Association (MIAA)', sports: D2_SPORTS },
  'grand valley state university': { division: 'Division II', subdivision: undefined, conference: 'Great Lakes Intercollegiate Athletic Conference (GLIAC)', sports: D2_SPORTS },
  'colorado school of mines': { division: 'Division II', subdivision: undefined, conference: 'Rocky Mountain Athletic Conference (RMAC)', sports: D2_SPORTS },
  'minnesota state university-mankato': { division: 'Division II', subdivision: undefined, conference: 'Northern Sun Intercollegiate Conference (NSIC)', sports: [...D2_SPORTS, 'Ice Hockey'] },
  'humboldt state university': { division: 'Division II', subdivision: undefined, conference: 'California Collegiate Athletic Association (CCAA)', sports: D2_SPORTS },
  'university of findlay': { division: 'Division II', subdivision: undefined, conference: 'Great Midwest Athletic Conference (G-MAC)', sports: D2_SPORTS },

  // ─── Notable Division III ───────────────────────────────────────────────
  'massachusetts institute of technology': { division: 'Division III', subdivision: undefined, conference: 'New England Women\'s and Men\'s Athletic Conference (NEWMAC)', sports: D3_SPORTS },
  'university of chicago': { division: 'Division III', subdivision: undefined, conference: 'University Athletic Association (UAA)', sports: [...D3_SPORTS, 'Wrestling', 'Fencing'] },
  'amherst college': { division: 'Division III', subdivision: undefined, conference: 'New England Small College Athletic Conference (NESCAC)', sports: [...D3_SPORTS, 'Ice Hockey', 'Lacrosse', 'Swimming', 'Rowing', 'Wrestling', 'Field Hockey', 'Squash', 'Skiing'] },
  'williams college': { division: 'Division III', subdivision: undefined, conference: 'New England Small College Athletic Conference (NESCAC)', sports: [...D3_SPORTS, 'Ice Hockey', 'Lacrosse', 'Rowing', 'Field Hockey', 'Squash', 'Skiing', 'Sailing'] },
  'bowdoin college': { division: 'Division III', subdivision: undefined, conference: 'New England Small College Athletic Conference (NESCAC)', sports: [...D3_SPORTS, 'Ice Hockey', 'Lacrosse', 'Rowing', 'Field Hockey', 'Squash', 'Sailing', 'Skiing'] },
  'middlebury college': { division: 'Division III', subdivision: undefined, conference: 'New England Small College Athletic Conference (NESCAC)', sports: [...D3_SPORTS, 'Ice Hockey', 'Lacrosse', 'Skiing', 'Rowing', 'Field Hockey', 'Squash'] },
  'hamilton college': { division: 'Division III', subdivision: undefined, conference: 'New England Small College Athletic Conference (NESCAC)', sports: D3_SPORTS },
  'colby college': { division: 'Division III', subdivision: undefined, conference: 'New England Small College Athletic Conference (NESCAC)', sports: [...D3_SPORTS, 'Ice Hockey', 'Rowing', 'Lacrosse', 'Skiing', 'Squash'] },
  'wesleyan university': { division: 'Division III', subdivision: undefined, conference: 'New England Small College Athletic Conference (NESCAC)', sports: D3_SPORTS },
  'tufts university': { division: 'Division III', subdivision: undefined, conference: 'New England Small College Athletic Conference (NESCAC)', sports: [...D3_SPORTS, 'Rowing', 'Sailing'] },
  'trinity college': { division: 'Division III', subdivision: undefined, conference: 'New England Small College Athletic Conference (NESCAC)', sports: [...D3_SPORTS, 'Rowing', 'Sailing', 'Squash', 'Ice Hockey'] },
  'pomona college': { division: 'Division III', subdivision: undefined, conference: 'Southern California Intercollegiate Athletic Conference (SCIAC)', sports: D3_SPORTS },
  'claremont mckenna college': { division: 'Division III', subdivision: undefined, conference: 'Southern California Intercollegiate Athletic Conference (SCIAC)', sports: D3_SPORTS },
  'harvey mudd college': { division: 'Division III', subdivision: undefined, conference: 'Southern California Intercollegiate Athletic Conference (SCIAC)', sports: D3_SPORTS },
  'swarthmore college': { division: 'Division III', subdivision: undefined, conference: 'Centennial Conference', sports: D3_SPORTS },
  'haverford college': { division: 'Division III', subdivision: undefined, conference: 'Centennial Conference', sports: D3_SPORTS },
  'gettysburg college': { division: 'Division III', subdivision: undefined, conference: 'Centennial Conference', sports: D3_SPORTS },
  'johns hopkins university': { division: 'Division III', subdivision: undefined, conference: 'Centennial Conference', sports: [...D3_SPORTS, 'Lacrosse'] },
  'carnegie mellon university': { division: 'Division III', subdivision: undefined, conference: 'University Athletic Association (UAA)', sports: D3_SPORTS },
  'emory university': { division: 'Division III', subdivision: undefined, conference: 'University Athletic Association (UAA)', sports: D3_SPORTS },
  'case western reserve university': { division: 'Division III', subdivision: undefined, conference: 'University Athletic Association (UAA)', sports: D3_SPORTS },
  'brandeis university': { division: 'Division III', subdivision: undefined, conference: 'University Athletic Association (UAA)', sports: [...D3_SPORTS, 'Rowing'] },
  'washington university in st louis': { division: 'Division III', subdivision: undefined, conference: 'University Athletic Association (UAA)', sports: D3_SPORTS },
  'new york university': { division: 'Division III', subdivision: undefined, conference: 'University Athletic Association (UAA)', sports: D3_SPORTS },
  'ithaca college': { division: 'Division III', subdivision: undefined, conference: 'Liberty League', sports: D3_SPORTS },
  'rochester institute of technology': { division: 'Division III', subdivision: undefined, conference: 'Liberty League', sports: [...D3_SPORTS, 'Ice Hockey'] },
  'union college': { division: 'Division III', subdivision: undefined, conference: 'Liberty League', sports: [...D3_SPORTS, 'Ice Hockey'] },
  'rensselaer polytechnic institute': { division: 'Division III', subdivision: undefined, conference: 'Liberty League', sports: [...D3_SPORTS, 'Ice Hockey'] },
};

export function lookupNcaa(schoolName: string): NcaaInfo | undefined {
  const normalized = schoolName.toLowerCase().trim();
  if (NCAA_DATA[normalized]) return NCAA_DATA[normalized];

  // Fuzzy match: check if any key is contained in the school name or vice versa
  for (const [key, info] of Object.entries(NCAA_DATA)) {
    const keyParts = key.split(' ').filter((p) => p.length > 3);
    const matchCount = keyParts.filter((p) => normalized.includes(p)).length;
    if (matchCount >= 2 && matchCount / keyParts.length > 0.6) return info;
  }
  return undefined;
}
