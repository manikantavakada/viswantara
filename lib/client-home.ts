// Static artwork and content from the approved homepage. No embedded scripts.
export const clientHome = String.raw`
<div class="line trust">
<div class=box><span class=badge>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M12 22V3m0 5C7 8 5 6 5 3c4 0 7 2 7 5Zm0 4c5 0 7-2 7-5-4 0-7 2-7 5Zm0 4c-5 0-7-2-7-5 4 0 7 2 7 5Zm0 4c5 0 7-2 7-5-4 0-7 2-7 5Z"/></svg></span><span>Agricultural<br>Commodities</span></div>
<div class=box><span class=badge>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M6 3h12v4H6Zm1 4-3 4v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8l-3-4M4 13h16"/></svg></span><span>Value-Added<br>Foods</span></div>
<div class=box><span class=badge>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M3 12l9-9h8l1 1v8l-9 9a2 2 0 0 1-3 0l-6-6a2 2 0 0 1 0-3Zm13-5h1"/></svg></span><span>Consumer<br>Brand</span></div>
<div class=box><span class=badge>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M4 7h16M4 17h16M12 2c-5 5-5 15 0 20 5-5 5-15 0-20Z"/></svg></span><span>Global<br>Markets</span></div>
<div class=box><span class=badge>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M1 7l4-4 4 2 6-1 4 2 4 5-4 4-5 6-4-2-7-5ZM16 6l-6 5q-5 0-1-4l3-2M13 9l6 6M6 17l3-3m0 5 3-3m0 5 3-3"/></svg></span><span>Trade<br>Partnerships</span></div></div>
<section id=about class=row>
<div class="company-globe motion-frame">
<div class="globe-backdrop" aria-hidden="true"></div>
<svg class="globe-filter" width="0" height="0" aria-hidden="true" focusable="false">
  <filter id="globe-navy" color-interpolation-filters="sRGB">
    <feColorMatrix type="saturate" values="0"/>
    <feComponentTransfer result="ocean-and-land">
      <feFuncR type="table" tableValues=".01 .035 .12 .40 .63 .88"/>
      <feFuncG type="table" tableValues=".07 .23 .39 .61 .77 .90"/>
      <feFuncB type="table" tableValues=".14 .39 .58 .78 .89 .98"/>
    </feComponentTransfer>
    <feColorMatrix in="SourceGraphic" type="matrix" result="warm-highlight-mask"
      values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3 0 -3 0 -.18"/>
    <feComposite in="SourceGraphic" in2="warm-highlight-mask" operator="in" result="warm-highlights"/>
    <feMerge>
      <feMergeNode in="ocean-and-land"/>
      <feMergeNode in="warm-highlights"/>
    </feMerge>
  </filter>
</svg>
<video muted playsinline loop preload="none" aria-label="Animated globe showing trade routes from India" poster="/motion/routes.webp" src="/motion/routes.mp4"></video></div>
<div>
<div class=tag>The Company</div>
<h2>Indian Roots.<br>International Vision.</h2>
<p>Vishwvantara Exports Pvt Ltd is an India-based food export company. We source and supply agricultural commodities, food products and consumer goods under our own brand, Vishvanta.<br><br>From whole red chillies and rice to Vishvanta ghee, we build lasting relationships through consistent quality and dependable service.</p>
<a class="btn light" href="#markets">Discover Vishwvantara →</a></div>
</section>
<section id=products>
<div class=tag>Our Business Portfolio</div>
<h2>Diverse Products. Global Possibilities.</h2>
<p>A growing portfolio of carefully sourced foods and Vishvanta products for international markets.</p>
</section>
<div class=cards>
<a class="card" href="/products/chillies"><img loading="lazy" alt="Whole dried red chillies" src="/images/home/chillies.webp"><span class=badge>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M12 23V12Q1 12 2 3Q12 3 12 12Q12 2 22 2Q22 13 12 13M6 7L12 13L18 6"/></svg></span>
<h3>Agricultural<br>Commodities</h3>
<p>We source Indian agricultural commodities, including Teja and Sannam red chillies, to meet buyer specifications.</p><span class=arrow>→</span></a>
<a class="card" href="/products/rice"><img loading="lazy" alt="rice" src="/images/home/rice.webp"><span class=badge>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M3 10h18q-1 10-9 10T3 10ZM5 10q7-14 14 0M7 22h10"/></svg></span>
<h3>Food &amp; Value-Added<br>Products</h3>
<p>Our range includes rice and other foods selected for consistent quality across markets.</p><span class=arrow>→</span></a>
<a class="card" href="/products/ghee"><img loading="lazy" alt="ghee" src="/images/home/ghee.webp"><span class=badge>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M5 3h14v4H5ZM6 7l-2 4v10h16V11l-2-4M4 12h16"/></svg></span>
<h3>Vishvanta<br>Consumer Products</h3>
<p>Our Vishvanta range brings Indian foods, including cow and buffalo ghee, to retail shelves.</p><span class=arrow>→</span></a></div>
<section class=row id=brand>
<svg class="silk" viewBox="0 0 1320 520" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="silk"><stop stop-color="#23519b" stop-opacity="0"/><stop offset=".24" stop-color="#16478b"/><stop offset=".48" stop-color="#092555"/><stop offset=".72" stop-color="#005936"/><stop offset=".88" stop-color="#1b8256"/><stop offset="1" stop-color="#91bb72" stop-opacity="0"/></linearGradient></defs>
<path d="M237 412C589 452 597 153 898 221S1181 236 1380 17L1380 306Q1221 433 993 353C608 235 610 521 237 412" fill="url(#silk)"/>
<path d="M260 419C571 458 643 136 882 194S1161 246 1340 44" stroke="url(#metal)" stroke-width="3" fill="none"/>
<path d="M300 426C670 468 648 206 930 311S1213 402 1360 270" stroke="url(#metal)" stroke-width="7" fill="none"/>
<path d="M300 432C670 478 648 222 930 327S1213 418 1360 285" stroke="url(#metal)" stroke-width="2" fill="none"/></svg>
<div>
<div class=tag>Our Consumer Brand</div>
<h2 class=word>
<svg class="Vishvanta" viewBox="235 193 725 590" role="img" aria-label="Vishvanta"><image width="1200" height="896" href="/images/home/wordmark.webp"/></svg></h2>
<p>Vishvanta™ is the flagship consumer brand of Vishwvantara Exports Pvt Ltd. Our range begins with pure cow and buffalo ghee, bringing the flavours of Indian cooking to households around the world.</p>
<a class="btn light" href="/vishvanta">Explore Vishvanta →</a></div>
<a class="stage" href="/products/ghee" aria-label="Explore Vishvanta cow and buffalo ghee">
<svg viewBox="0 0 1100 740" width="100%" role="img" aria-label="Vishvanta cow and buffalo ghee on a golden podium">
<defs>
<linearGradient id="metal"><stop stop-color="#905209"/><stop offset=".1" stop-color="#ffe599"/><stop offset=".28" stop-color="#bc7510"/><stop offset=".5" stop-color="#ffedac"/><stop offset=".75" stop-color="#bd7819"/><stop offset=".92" stop-color="#fff0ab"/><stop offset="1" stop-color="#945606"/></linearGradient>
<linearGradient id="stone" x2="0" y2="1"><stop stop-color="#fffdf3"/><stop offset="1" stop-color="#e9c795"/></linearGradient>
<linearGradient id="foliage" x2="1" y2="1"><stop stop-color="#bed74b"/><stop offset=".55" stop-color="#548410"/><stop offset="1" stop-color="#154826"/></linearGradient>
<radialGradient id="shade"><stop stop-color="#713609" stop-opacity=".44"/><stop offset="1" stop-color="#a15e0e" stop-opacity="0"/></radialGradient>

<clipPath id="original"><path d="M73 51C73 9 377 5 381 50L380 73L375 82V476C374 516 81 516 79 477L79 82L74 75Z M482 50C484 8 789 8 791 50L790 75L784 83V476C783 516 489 516 488 476L488 83L482 74Z M335 563Q335 554 355 551L377 537L423 527L448 510L469 531L508 550Q534 554 528 575Q520 616 468 633Q483 649 434 650Q386 649 397 634Q340 617 335 563Z"/></clipPath></defs>
<ellipse cx="552" cy="652" rx="547" ry="75" fill="url(#shade)"/>


<path fill="url(#metal)" d="M76 548H1024V614C1024 691 76 691 76 614Z"/>
<path fill="url(#stone)" d="M76 548H1024V605C1024 679 76 679 76 605Z"/>
<ellipse cx="550" cy="548" rx="474" ry="60" fill="#fff6e1" stroke="url(#metal)" stroke-width="4"/>
<ellipse cx="343" cy="544" rx="205" ry="37" fill="url(#shade)"/><ellipse cx="758" cy="544" rx="205" ry="37" fill="url(#shade)"/>
<ellipse cx="550" cy="687" rx="137" ry="22" fill="url(#shade)"/>
<image x="0" y="0" width="800" height="651" transform="translate(118 38)" clip-path="url(#original)" href="/images/home/tins.webp"/></svg></a>
</section>
<section class=scene id=quality>
<div>
<div class=tag>Our Approach</div>
<h2>Quality & Traceability</h2><em>Quality at Every Step. Confidence in Every Shipment.</em>
<p>Our approach to quality covers supplier selection, product specifications, packaging and shipment preparation. We focus on consistency, traceability and the requirements of each market.</p></div><img loading="lazy" alt="Quality & Traceability" src="/images/home/supply.webp">
</section>
<div class="line ">
<div class=box>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M12 23V12Q1 12 2 3Q12 3 12 12Q12 2 22 2Q22 13 12 13M6 7L12 13L18 6"/></svg><span>Sourcing at Origin<small>Direct sourcing from producers</small></span></div>
<div class=box>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M8 4H4v18h16V4h-4M8 2h8v5H8ZM8 12h8m-8 5h8"/></svg><span>Food Safety &amp; Quality<small>Product specifications and quality checks</small></span></div>
<div class=box>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M8 2h8M10 2v7L3 21h18L14 9V2M7 15h10"/></svg><span>Batch Traceability<small>Traceability from sourcing to shipment</small></span></div>
<div class=box>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M2 14h8v8H2ZM14 14h8v8h-8ZM8 2h8v8H8ZM6 14v-2h12v2M12 10v2"/></svg><span>Export-Grade Packing<small>Product protection and presentation</small></span></div>
<div class=box>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M12 2L3 5v8q0 6 9 10 9-4 9-10V5ZM7 12l4 4 6-7"/></svg><span>Reliable Global Supply<small>Coordinated packing and shipment</small></span></div></div>
<!-- certifications --><section class=scene id=markets>
<div>
<div class=tag>Global Markets</div>
<h2>Connecting Markets.<br>Creating Opportunities.</h2><em>Building lasting trade relationships across international markets.</em>
<p>With our corporate office in India and regional presence in the UAE, we work with importers, distributors, retailers and food businesses. Our focus markets include the UAE, Sri Lanka, Saudi Arabia, China and Thailand.</p></div>
<figure class="mapArt"><img loading="lazy" alt="Global Markets" src="/images/home/shipping.webp"></figure>
</section>
<div class=line>
<div class=place><img loading="lazy" alt="UAE" src="/images/home/uae.webp"><span>🇦🇪</span>UAE</div>
<div class=place><img loading="lazy" alt="SRI LANKA" src="/images/home/sri-lanka.webp"><span>🇱🇰</span>SRI LANKA</div>
<div class=place><img loading="lazy" alt="Saudi Arabia" src="/images/home/saudi.webp"><span>🇸🇦</span>SAUDI<br>ARABIA</div>
<div class=place><img loading="lazy" alt="CHINA" src="/images/home/china.webp"><span>🇨🇳</span>CHINA</div>
<div class=place><img loading="lazy" alt="THAILAND" src="/images/home/thailand.webp"><span>🇹🇭</span>THAILAND</div></div>
<section class=scene id=partner>
<div>
<div class=tag>Partner With Us</div>
<h2>Let’s Build Lasting<br>Global Partnerships.</h2><em></em>
<p>We welcome importers, distributors, wholesalers, retailers and institutional buyers seeking dependable sourcing, consistent product quality and long-term business opportunities.</p>
<a class="btn" href="#contact">Partner With Us →</a></div><img loading="lazy" alt="Business partners shaking hands" src="/images/home/partners.webp">
</section>
<div class="line ">
<div class=box>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M1 7l4-4 4 2 6-1 4 2 4 5-4 4-5 6-4-2-7-5ZM16 6l-6 5q-5 0-1-4l3-2M13 9l6 6M6 17l3-3m0 5 3-3m0 5 3-3"/></svg><span>Trade Partner Support</span></div>
<div class=box>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M2 6h13v12H2ZM15 10h4l4 5v3h-8M6 18a2 2 0 1 0 .1 0m12 0a2 2 0 1 0 .1 0"/></svg><span>Reliable Supply Chain</span></div>
<div class=box>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M3 22V12h4v10ZM10 22V8h4v14ZM17 22V3h4v19Z"/></svg><span>Diverse Product Portfolio</span></div>
<div class=box>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3a4 4 0 1 0 .1 0M5 21q0-16 14 0ZM3 7a3 3 0 1 0 .1 0M21 7a3 3 0 1 0 .1 0"/></svg><span>Dedicated Business Support</span></div>
<div class=box>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M12 23V12Q1 12 2 3Q12 3 12 12Q12 2 22 2Q22 13 12 13M6 7L12 13L18 6"/></svg><span>Mutual Growth</span></div></div>
<section class=row id=contact>
<div>
<div class=tag>Contact & Business Enquiries</div>
<h2>Let’s Discuss Your<br>Business Requirements.</h2>
<p>Whether you want to source products, explore distribution opportunities or discuss a partnership, our team is ready to assist you.</p>
<div class=line>
<a class="box" href="tel:+919160555946">
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M3 3h5l2 6-3 2q2 4 6 6l2-3 6 2v5Q4 23 3 3Z"/></svg>Mobile<small>+91-9160555946</small></a>
<a class="box" href="mailto:enquiry@vishwvantara.com">
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M2 5h20v14H2ZM2 5l10 8 10-8"/></svg>Email Us<small>enquiry@vishwvantara.com</small></a>
<div class=box>
<svg aria-hidden="true" class=icon viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M12 23Q-4 3 12 2Q28 3 12 23ZM12 7a3 3 0 1 0 .1 0"/></svg>Corporate Address
<address><strong>Vishwvantara Exports Pvt Ltd</strong><br>4-188, Upparagudem, Pedagonnuru, Mudinepalli Mandalam, Eluru District, Andhra Pradesh, India - 521329</address></div></div></div>
<form action="/api/enquiries" method="post">
<input type="hidden" name="returnTo" value="contact"><input type="hidden" name="product" value="">
<input type="hidden" name="website" value="">
<div class="formtop">
<h3>Business enquiry</h3><small>* Required fields</small></div>
<label>Full name *<input type="text" autocomplete="name" placeholder="Your name" maxlength="100" name="name" minlength="2" required></label>
<label>Company name *<input type="text" autocomplete="organization" placeholder="Company or organisation" maxlength="100" name="company" minlength="2" required></label>
<label>Email address *<input type="email" autocomplete="email" placeholder="name@company.com" maxlength="100" name="email" required></label>
<label>Country / region *<input type="text" autocomplete="country-name" placeholder="Your country" maxlength="100" name="country" minlength="2" required></label>
<label>Phone number *<input required pattern="[+][0-9 \(\)\-]{7,24}" title="Include + and your country code" type="tel" autocomplete="tel" placeholder="Include country code" maxlength="25" name="phone"></label>
<label data-extra>WhatsApp number<input type="tel" autocomplete="off" placeholder="Include country code" maxlength="100" name="WhatsApp number"></label>
<label data-extra>Business type *<select name="Business type" required><option value="">Select</option><option>Importer</option><option>Distributor</option><option>Wholesaler</option><option>Retailer</option><option>Foodservice</option><option>Other</option></select></label>
<label data-extra>Product of interest<select name="Product of interest"><option value="">Select</option><option>Cow ghee</option><option>Buffalo ghee</option><option>Whole red chillies</option><option>Rice</option><option>Multiple products</option><option>Other Products</option></select></label>
<label>Estimated quantity *<input required type="text" autocomplete="off" placeholder="e.g. 500 kg or 100 tins" maxlength="100" name="quantity"></label>
<label data-extra>Delivery destination<input type="text" autocomplete="off" placeholder="City or port, country" maxlength="100" name="Delivery destination"></label>
<label data-extra class=wide>Enquiry type<select name="Enquiry type"><option value="">Select</option><option>Product Enquiry</option><option>Request for Quotation</option><option>Sample Request</option><option>Import &amp; Export Enquiry</option><option>Distribution Partnership</option><option>Supplier Registration</option><option>Business Collaboration</option><option>Other Enquiries</option></select></label>
<label class=wide>Enquiry details<textarea rows="2" maxlength="600" placeholder="Tell us about pack sizes, samples, pricing or delivery dates." name="message"></textarea></label><button>➤ &nbsp; Send Enquiry</button><small>Our export team will respond by email.</small>
</form>
</section>
<section id=brochures>
<div class=tag>Brochures</div>
<div class=books>
<a download="Vishwvantara_Company_Brochure.pdf" href="/company-profile.pdf"><img loading="lazy" alt="" src="/images/home/profile.jpg"><span><b>Corporate Profile</b><small>↓ Download PDF</small></span></a>
<a download="Vishwvantara_Product_Brochure.pdf" href="/product-catalogue.pdf"><img loading="lazy" alt="" src="/images/home/catalogue.jpg"><span><b>Product Catalogue</b><small>↓ Download PDF</small></span></a></div>
</section>
<footer>
<div>
<a class=logo href="#main">
<svg class="Vishwvantara" viewBox="762 201 524 517" role="img" aria-label="Vishwvantara"><image width="2048" height="1228" href="/images/home/corporate.webp"/></svg>
<svg class="Corporate" viewBox="452 740 1144 222" role="img" aria-label="Corporate"><image width="2048" height="1228" href="/images/home/corporate.webp"/></svg></a></div>
<div><b>Quick Links</b>
<a class="" href="#main">Home</a>
<a class="" href="#about">About Us</a>
<a class="" href="#products">Our Products ⌄</a>
<a class="" href="/vishvanta">Vishvanta</a>
<a class="" href="/vishvanta#enquiry">Trade Enquiry</a>
<div class="social">
<a href="https://www.instagram.com/vishwvantara/" target="_blank" rel="noopener noreferrer" aria-label="Instagram @vishwvantara" title="Instagram @vishwvantara">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg></a>
<a href="https://www.youtube.com/@vishwvantara" target="_blank" rel="noopener noreferrer" aria-label="YouTube @vishwvantara" title="YouTube @vishwvantara">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path fill="currentColor" stroke="none" fill-rule="evenodd" d="M12 4Q3 4 2 6Q0 12 2 18Q3 20 12 20T22 18Q24 12 22 6Q21 4 12 4M10 8L17 12L10 16Z"/></svg></a>
<a href="https://www.facebook.com/vishwvantara/" target="_blank" rel="noopener noreferrer" aria-label="Facebook @vishwvantara" title="Facebook @vishwvantara">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path fill="currentColor" stroke="none" d="M14 22v-9h3l.5-3.5H14V7c0-1 .4-1.8 2-1.8h2V2.1Q16 1.8 14.8 2C11 2 10 4.5 10 7v2.5H7V13h3v9Z"/></svg></a></div></div>
<div class=office><b>Corporate Office (India)</b>
<a class="" href="tel:+919160555946">
<svg class="contactMark" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#ffda82" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h5l2 6-3 2q2 4 6 6l2-3 6 2v5Q4 23 3 3Z"/></svg>+91-9160555946</a>
<a class="" href="mailto:enquiry@vishwvantara.com">
<svg class="contactMark" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#ffda82" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5h20v14H2ZM2 5l10 8 10-8"/></svg>enquiry@vishwvantara.com</a>
<address>
<svg class="contactMark" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#ffda82" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0"/></svg><strong>Vishwvantara Exports Pvt Ltd</strong><br>4-188, Upparagudem, Pedagonnuru, Mudinepalli Mandalam, Eluru District, Andhra Pradesh, India - 521329</address></div>
<div class=office><b>Regional Office (GCC)</b>
<a class="" href="tel:+971555979546">
<svg class="contactMark" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#ffda82" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h5l2 6-3 2q2 4 6 6l2-3 6 2v5Q4 23 3 3Z"/></svg>+971-555979546</a>
<a class="" href="mailto:Enquiry@vishvanta.com">
<svg class="contactMark" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#ffda82" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5h20v14H2ZM2 5l10 8 10-8"/></svg>Enquiry@vishvanta.com</a>
<address>
<svg class="contactMark" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#ffda82" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0"/></svg><strong>Vishvanta Agri Foods LLC</strong><br>Flat No. 304, Al Nahda, Dubai,<br>United Arab Emirates</address></div><aside>© 2026 Vishwvantara Exports Pvt Ltd. All Rights Reserved.
<a href="#main">Back to top ↑</a></aside>
</footer>`
