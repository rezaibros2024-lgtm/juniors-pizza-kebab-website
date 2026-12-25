// Wording for the search pages. Prices are never typed here: menu cards come from index.html.
const copy = h => `<div class="copy">${h}</div>`;
const menuWrap = (...s) => `<div class="menu2" id="menu">\n${s.join('\n')}\n</div>`;
const names = a => a.map(i => i.name);

export const pages = [
{
  slug: 'pizza-cheltenham', crumb: 'Pizza', og: 'pizza',
  title: 'Pizza Cheltenham | Takeaway at 29 Bernard St | Juniors',
  description: 'Traditional and gourmet pizza takeaway in Cheltenham, from small to family size. See the menu and prices, then order pickup online or call (03) 9553 4025.',
  h1: 'Pizza in Cheltenham',
  lede: "There's been a pizza shop at 29 Bernard Street since 1990. Pick a traditional favourite or a loaded gourmet, choose your size, and we'll make it to order.",
  photo: { img: 'taste-of-the-menu', alt: 'Five freshly baked pizzas with garlic bread on the side' },
  body: ({ section, all, list, allergy }) => menuWrap(
    section('pizzas'), section('gourmet'),
    section('deals', { only: ['Large Combo', 'Two Mediums', 'Family Feast', 'Gourmet Night', 'Mixed Feast'], title: 'Pizza deals', note: 'Order online for pickup, or call (03) 9553 4025' }),
    allergy) + copy(`
<h2>Which size should you get?</h2>
<p>Traditional pizzas come in four sizes: small (9 inch), medium (11 inch), large (13 inch) and family (15 inch). Gourmet pizzas start at medium, because there's more on top.</p>
<p>Can't agree on a flavour? <strong>Half &amp; Half</strong> puts any two traditional pizzas on one base.</p>
<h2>Good to know</h2>
<h3>Vegetarian pizzas</h3>
<p>${list(names([...all('pizzas'), ...all('gourmet')].filter(i => i.veg)))} have no meat.</p>
<h3>If you like heat</h3>
<p>Go for the ${list(names([...all('pizzas'), ...all('gourmet')].filter(i => i.hot)))}.</p>
<h3>Gluten-free base</h3>
<p>You can swap to a gluten-free base on large pizzas. Our kitchen handles gluten, so traces may be present. Please tell us about any allergy when you order.</p>
<h3>Pizza with doner on it</h3>
<p>The Kebab Pizza has seasoned lamb doner, onion, capsicum and garlic sauce. Prefer yours in a wrap? See our <a href="/kebabs-cheltenham/">doner kebabs</a>.</p>`)
},
{
  slug: 'kebabs-cheltenham', crumb: 'Kebabs', og: 'kebabs',
  title: 'Kebabs Cheltenham | Doner Wraps & Platters | Juniors',
  description: 'Chicken, lamb and mixed doner kebabs in Cheltenham, plus falafel wraps and platters with chips and salad. Order pickup online or call (03) 9553 4025.',
  h1: 'Doner kebabs in Cheltenham',
  lede: 'Chicken, lamb or a mix of both, wrapped fresh with salad and sauce. Hungrier than that? Get the platter with chips.',
  photo: { img: 'wrap-mixed', alt: 'Doner kebab wrap filled with chicken, lamb, lettuce, tomato and onion' },
  body: ({ section, allergy }) => menuWrap(
    section('kebabs'), section('platters'),
    section('deals', { only: ['Chicken Wrap Meal Deal', '2 Wraps + 2 Cans'], title: 'Kebab deals', note: 'Order online for pickup, or call (03) 9553 4025' }),
    section('pizzas', { only: ['Kebab Pizza'], title: 'Kebab on a pizza', note: 'Lamb doner, onion, capsicum and garlic sauce' }),
    allergy) + copy(`
<h2>Wrap, platter or HSP?</h2>
<ul>
<li><strong>Wrap:</strong> doner meat, salad and sauce rolled up. The easy one to eat on the go.</li>
<li><strong>Platter:</strong> doner meat with chips and fresh salad on the side. A proper sit-down meal.</li>
<li><strong><a href="/hsp-cheltenham/">HSP</a>:</strong> chips loaded with doner meat and sauce, with no salad.</li>
</ul>
<h2>Good to know</h2>
<h3>Choosing your sauce</h3>
<p>We have garlic, chilli, BBQ and sweet chilli. If you're ordering online or through the basket, put your choice in the notes.</p>
<h3>No meat?</h3>
<p>The Falafel Wrap comes with lettuce, tomato, onion, cucumber and your choice of sauce.</p>
<h3>Kebabs at lunchtime</h3>
<p>We open at 11:30am from Tuesday to Sunday. A chicken wrap is also one of the choices in our Tuesday to Thursday <a href="/lunch-deals/">Lunch Deal</a>.</p>`)
},
{
  slug: 'hsp-cheltenham', crumb: 'HSP', og: 'hsp',
  title: 'HSP Cheltenham | Loaded Snack Packs | Juniors',
  description: 'Loaded HSP in Cheltenham: hot chips topped with chicken, lamb or mixed doner and your choice of sauce. Small to Party/XL. Order pickup online.',
  h1: 'HSP in Cheltenham',
  lede: 'Hot chips, a pile of doner meat and plenty of sauce. Get a small for yourself, or a Party/XL that fills a large pizza box.',
  photo: { img: 'hsp-family', alt: 'Loaded HSP with mixed chicken and lamb doner, garlic and chilli sauce' },
  body: ({ section, allergy }) => menuWrap(
    section('hsp'),
    section('deals', { only: ['Share HSP', 'Mixed Feast'], title: 'HSP deals', note: 'Order online for pickup, or call (03) 9553 4025' }),
    allergy) + copy(`
<h2>How to build your HSP</h2>
<ol>
<li><strong>Pick a size.</strong> There are five, from small up to Party/XL.</li>
<li><strong>Pick your meat.</strong> Chicken doner, lamb doner or a mix of both.</li>
<li><strong>Pick your sauce.</strong> Garlic, chilli, BBQ or sweet chilli. You can add extra sauce, cheese, meat or chips in the basket.</li>
</ol>
<h2>Good to know</h2>
<h3>How big is the Party/XL?</h3>
<p>It comes in a large pizza box, packed to the edges. It's made for a table of people, so it's a handy one for footy nights and <a href="/catering/">group orders</a>.</p>
<h3>Someone wants pizza instead?</h3>
<p>The Mixed Feast has a medium traditional <a href="/pizza-cheltenham/">pizza</a>, a medium HSP and a drink to share.</p>
<h3>Want salad with it?</h3>
<p>Go for a <a href="/kebabs-cheltenham/">kebab platter</a>, which has doner meat, chips and fresh salad.</p>`)
},
{
  slug: 'lunch-deals', crumb: 'Lunch deals', og: 'lunch',
  title: 'Lunch Deals Cheltenham | Pizza, Wrap or HSP | Juniors',
  description: 'Lunch in Cheltenham from 11:30am. Our Lunch Deal is a small pizza, chicken wrap or small HSP with a can, Tuesday to Thursday until 3pm. Order pickup.',
  h1: 'Lunch deals in Cheltenham',
  lede: 'A small pizza, a chicken wrap or a small HSP, with a can of drink. Tuesday to Thursday, 11:30am to 3pm.',
  photo: { img: 'wrap-lamb', alt: 'Chicken doner kebab wrap with lettuce and tomato' },
  body: ({ section, allergy }) => menuWrap(
    section('deals', { only: ['Lunch Deal', 'Chicken Wrap Meal Deal', '2 Wraps + 2 Cans'], title: 'Lunch deals', note: 'Lunch Deal: Tuesday to Thursday, 11:30am to 3pm' }),
    section('kebabs', { title: 'Quick lunch wraps', note: 'Wrapped fresh to order' }),
    allergy) + copy(`
<h2>How the Lunch Deal works</h2>
<ul>
<li><strong>When:</strong> Tuesday, Wednesday and Thursday, from 11:30am to 3pm.</li>
<li><strong>What:</strong> choose a small pizza, a chicken wrap or a small HSP. A can of drink is included.</li>
<li><strong>How:</strong> order online for pickup during those hours, or call (03) 9553 4025.</li>
</ul>
<h2>Working or shopping nearby?</h2>
<p>We're at 29 Bernard Street, a short drive from Westfield Southland. If your break is short, order ahead online and pick it up when it's ready.</p>
<h2>Friday to Sunday</h2>
<p>The Lunch Deal isn't on, but we're open from 11:30am with the full menu, including <a href="/pizza-cheltenham/">pizza</a>, <a href="/kebabs-cheltenham/">kebabs</a> and <a href="/hsp-cheltenham/">HSP</a>. We're closed on Mondays.</p>
<p>Feeding the whole office? Have a look at <a href="/catering/">group orders</a>.</p>`)
},
{
  slug: 'catering', crumb: 'Catering and group orders', og: 'catering', callFirst: true,
  title: 'Catering & Group Orders Cheltenham | Juniors Pizza & Kebab',
  description: 'Pizza, kebab and HSP group orders in Cheltenham for schools, clubs, workplaces and parties. Call (03) 9553 4025 at least 24 hours ahead to plan yours.',
  h1: 'Catering and group orders in Cheltenham',
  lede: "Pizzas, kebab wraps, loaded HSP, garlic bread, chips and drinks for school events, club nights, staff lunches and parties. Tell us how many you're feeding and we'll help you work out the order.",
  photo: { img: 'spread', alt: 'Table of pizzas, garlic bread and cheesy garlic bread for a group' },
  body: ({ section, allergy }) => copy(`
<h2>Schools, clubs and workplaces</h2>
<div class="offer">
<p><strong>10% off group orders over $100</strong></p>
<p>For schools, clubs and workplaces. Order at least 24 hours ahead and say “COMMUNITY” when you call. Can't be combined with other offers.</p>
</div>`) + menuWrap(
    section('deals', { only: ['Party Pack', 'Large Party Pack', 'Family Feast'], title: 'Packs for a group', note: 'Call (03) 9553 4025 to order' }),
    section('hsp', { only: ['Family', 'Party/XL (large pizza box, packed to the edges)'], title: 'HSP to share', note: 'Pick your meat and sauce' }),
    allergy) + copy(`
<h2>How to place a group order</h2>
<ol>
<li><strong>Call us on <a href="tel:+61395534025">(03) 9553 4025</a>,</strong> at least 24 hours ahead if you can.</li>
<li><strong>Tell us</strong> the day, the time, how many people and any allergies.</li>
<li><strong>Pick up</strong> from 29 Bernard Street, Cheltenham. If you need delivery, ask us when you call.</li>
</ol>
<h2>Feeding a mixed crowd</h2>
<p>A mix of <a href="/pizza-cheltenham/">pizzas</a> and <a href="/kebabs-cheltenham/">wraps</a> covers most groups, and there are vegetarian pizzas and a falafel wrap too. Our kitchen handles gluten, nuts and other allergens, so please talk to us first if anyone has an allergy.</p>`)
}
];
