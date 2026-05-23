import './App.css'

import author02 from './assets/images/author-02.jpg'
import author03 from './assets/images/author-03.jpg'
import author from './assets/images/author.jpg'
import banner01 from './assets/images/banner-01.png'
import banner02 from './assets/images/banner-02.png'
import collection01 from './assets/images/collection-01.jpg'
import discover01 from './assets/images/discover-01.jpg'
import discover02 from './assets/images/discover-02.jpg'
import discover03 from './assets/images/discover-03.jpg'
import discover04 from './assets/images/discover-04.jpg'
import discover05 from './assets/images/discover-05.jpg'
import discover06 from './assets/images/discover-06.jpg'
import featured01 from './assets/images/featured-01.jpg'
import featured02 from './assets/images/featured-02.jpg'
import featured03 from './assets/images/featured-03.jpg'
import featured04 from './assets/images/featured-04.jpg'
import icon01 from './assets/images/icon-01.png'
import icon02 from './assets/images/icon-02.png'
import icon03 from './assets/images/icon-03.png'
import icon04 from './assets/images/icon-04.png'
import icon05 from './assets/images/icon-05.png'
import icon06 from './assets/images/icon-06.png'
import logo from './assets/images/logo.png'
import market01 from './assets/images/market-01.jpg'

const categories = [
  ['Blockchain', icon01],
  ['Digital Art', icon02],
  ['Music Art', icon03],
  ['Virtual World', icon04],
  ['Valuable', icon05],
  ['Triple NFT', icon06],
]

const collections = [
  ['Mutant Bored Ape Yacht Club', '310/340', 'Digital Crypto', 'Explore Mutant'],
  ['Bored Ape Kennel Club', '324/324', 'Visual Art', 'Explore Bored Ape'],
  ['Genesis Collective Statue', '380/394', 'Music Art', 'Explore Genesis'],
  ['Worldwide Artwork Ground', '426/468', 'Blockchain', 'Explore Worldwide'],
]

const marketItems = [
  ['Music Art Super Item', '2.03 ETH', '$8,240.50', '4D 08H 15M 42S', 'July 24th, 2022'],
  ['Digital Crypto Artwork', '2.03 ETH', '$7,200.50', '2D 06H 30M 25S', 'July 26th, 2022'],
  ['Blockchain Item One', '3.64 ETH', '$6,600.00', '6D 05H 40M 50S', 'July 28th, 2022'],
  ['Virtual Currency Art', '2.44 ETH', '$8,800.50', '3D 05H 20M 58S', 'July 14th, 2022'],
  ['Digital Art Item', '2.50 ETH', '$8,400.50', '4D 08H 32M 18S', 'July 16th, 2022'],
  ['Blockchain Music Design', '2.44 ETH', '$8,200.50', '5D 10H 22M 24S', 'July 18th, 2022'],
]

const featuredItems = [
  ['Triple Mutant Ape Bored', featured01],
  ['Bored Ape Kennel Club', featured02],
  ['Genesis Club by KMT', featured03],
  ['Crypto Aurora Guy', featured04],
]

const singleDiscoverItems = [
  ['Genesis Meta Boom', discover03, '5.15 ETH', '26th Nov'],
  ['Another Half Ape', discover04, '3.63 ETH', '24th Nov'],
  ['Pixel Sand Box', discover03, '4.68 ETH', '28th Nov'],
  ['Another Half Ape', discover04, '2.03 ETH', '25th Nov'],
  ['Invisible NFT Land', discover06, '2.03 ETH', '25th Nov'],
  ['Another Half Ape', discover05, '2.64 ETH', '25th Nov'],
]

const sellers = [
  ['NFT Top Artist', author, '8.6 ETH or $12,000'],
  ['George Brandon', author02, '4.8 ETH or $14,000'],
  ['Johnny Mayson', author03, '6.2 ETH or $26,000'],
  ['Liberty Artist', author, '4.5 ETH or $11,600'],
  ['Ronald Martino', author02, '7.2 ETH or $14,500'],
  ['Anthony Brown', author03, '8.6 ETH or $7,400'],
  ['Liberty Artist', author, '9.8 ETH or $14,200'],
  ['Ronald Martino', author02, '6.5 ETH or $15,000'],
  ['David Walker', author03, '2.5 ETH or $12,000'],
  ['Liberty Artist', author, '8.8 ETH or $16,800'],
  ['Anthony Brown', author02, '7.5 ETH or $15,400'],
  ['David Walker', author03, '5.2 ETH or $12,300'],
]

function App() {
  const page = window.location.pathname.includes('explore') ? 'explore' : 'home'

  return (
    <>
      <Header activePage={page} />
      {page === 'explore' ? <ExplorePage /> : <HomePage />}
      <Footer />
    </>
  )
}

function Header({ activePage }) {
  return (
    <header className="header-area header-sticky">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <nav className="main-nav">
              <a href="/" className="logo" aria-label="Liberty Market home">
                <img src={logo} alt="" />
              </a>
              <ul className="nav">
                <li>
                  <a href="/" className={activePage === 'home' ? 'active' : ''}>
                    Home
                  </a>
                </li>
                <li>
                  <a href="/explore" className={activePage === 'explore' ? 'active' : ''}>
                    Explore
                  </a>
                </li>
                <li>
                  <a href="#details">Item Details</a>
                </li>
                <li>
                  <a href="#author">Author</a>
                </li>
                <li>
                  <a href="#create">Create Yours</a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}

function HomePage() {
  return (
    <main>
      <section className="main-banner">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 align-self-center">
              <div className="header-text">
                <h6>Liberty NFT Market</h6>
                <h2>Create, Sell &amp; Collect Top NFT&apos;s.</h2>
                <p>
                  Liberty NFT Market is a professional design for NFT websites. This React
                  version keeps the original visual sections while using simple static
                  components.
                </p>
                <div className="buttons">
                  <div className="border-button">
                    <a href="/explore">Explore Top NFTs</a>
                  </div>
                  <div className="main-button">
                    <a href="https://youtube.com/templatemo" target="_blank" rel="noreferrer">
                      Watch Our Videos
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-5 offset-lg-1">
              <div className="template-banner-art">
                {[banner01, banner02].map((image) => (
                  <div className="item" key={image}>
                    <img src={image} alt="" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CategoriesCollections />
      <CreateNft />
      <MarketSection />
    </main>
  )
}

function CategoriesCollections() {
  return (
    <section className="categories-collections">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="categories">
              <div className="row">
                <SectionHeading title="Browse Through Our" highlight="Categories" suffix="Here." />
                {categories.map(([name, image]) => (
                  <div className="col-lg-2 col-sm-6" key={name}>
                    <div className="item">
                      <div className="icon">
                        <img src={image} alt="" />
                      </div>
                      <h4>{name}</h4>
                      <div className="icon-button">
                        <a href="#category" aria-label={`Open ${name}`}>
                          <i className="fa fa-angle-right" aria-hidden="true"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="col-lg-12">
            <div className="collections">
              <div className="row">
                <SectionHeading title="Explore Some Hot" highlight="Collections" suffix="In Market." />
                <div className="template-card-grid">
                  {collections.map(([name, count, category, cta]) => (
                    <div className="item" key={name}>
                      <img src={collection01} alt="" />
                      <div className="down-content">
                        <h4>{name}</h4>
                        <span className="collection">
                          Items In Collection:<br />
                          <strong>{count}</strong>
                        </span>
                        <span className="category">
                          Category:<br />
                          <strong>{category}</strong>
                        </span>
                        <div className="main-button">
                          <a href="/explore">{cta}</a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CreateNft() {
  const steps = [
    ['1', icon02, 'Set Up Your Wallet', 'NFT means Non-Fungible Token used in digital cryptocurrency markets.'],
    ['2', icon04, 'Add Your Digital NFT', 'Add artwork, collectibles, or music and prepare your item for the market.'],
    ['', icon06, 'Sell Your NFT & Make Profit', 'Publish your item and make it available to collectors around the world.'],
  ]

  return (
    <section className="create-nft" id="create">
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <div className="section-heading">
              <div className="line-dec"></div>
              <h2>Create Your NFT &amp; Put It On The Market.</h2>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="main-button">
              <a href="#create">Create Your NFT Now</a>
            </div>
          </div>
          {steps.map(([number, image, title, copy], index) => (
            <div className="col-lg-4" key={title}>
              <div className={`item ${index === 0 ? 'first-item' : ''} ${index === 1 ? 'second-item' : ''}`}>
                {number && (
                  <div className="number">
                    <h6>{number}</h6>
                  </div>
                )}
                <div className="icon">
                  <img src={image} alt="" />
                </div>
                <h4>{title}</h4>
                <p>{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function MarketSection() {
  return (
    <section className="currently-market" id="details">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="section-heading">
              <div className="line-dec"></div>
              <h2>
                <em>Items</em> Currently In The Market.
              </h2>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="filters">
              <ul>
                {['All Items', 'Music Art', 'Digital Art', 'Blockchain', 'Virtual'].map((item, index) => (
                  <li className={index === 0 ? 'active' : ''} key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {marketItems.map((item) => (
            <MarketItem key={item[0]} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}

function MarketItem({ item }) {
  const [title, bid, dollars, ends, date] = item

  return (
    <div className="col-lg-6 currently-market-item">
      <div className="item">
        <div className="left-image">
          <img src={market01} alt="" />
        </div>
        <div className="right-content">
          <h4>{title}</h4>
          <Author />
          <div className="line-dec"></div>
          <span className="bid">
            Current Bid<br />
            <strong>{bid}</strong>
            <br />
            <em>({dollars})</em>
          </span>
          <span className="ends">
            Ends In<br />
            <strong>{ends}</strong>
            <br />
            <em>({date})</em>
          </span>
          <div className="text-button">
            <a href="#details">View Item Details</a>
          </div>
        </div>
      </div>
    </div>
  )
}

function ExplorePage() {
  return (
    <main>
      <section className="page-heading">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>Liberty NFT Market</h6>
              <h2>Discover Some Top Items</h2>
              <span>
                Home &gt; <a href="/explore">Explore</a>
              </span>
            </div>
          </div>
        </div>
        <FeaturedExplore />
      </section>
      <DiscoverItems />
      <TopSeller />
    </main>
  )
}

function FeaturedExplore() {
  return (
    <div className="featured-explore">
      <div className="container-fluid">
        <div className="template-feature-grid">
          {featuredItems.map(([title, image]) => (
            <div className="item" key={title}>
              <div className="thumb">
                <img src={image} alt="" />
                <div className="hover-effect">
                  <div className="content">
                    <h4>{title}</h4>
                    <Author />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function DiscoverItems() {
  return (
    <section className="discover-items">
      <div className="container">
        <div className="row">
          <div className="col-lg-5">
            <div className="section-heading">
              <div className="line-dec"></div>
              <h2>
                Discover Some Of Our <em>Items</em>.
              </h2>
            </div>
          </div>
          <SearchForm />
          <DoubleDiscoverItem />
          {singleDiscoverItems.map((item) => (
            <SingleDiscoverItem item={item} key={`${item[0]}-${item[1]}`} />
          ))}
        </div>
      </div>
    </section>
  )
}

function SearchForm() {
  return (
    <div className="col-lg-7">
      <form id="search-form" action="#explore">
        <div className="row">
          <div className="col-lg-4">
            <fieldset>
              <input type="text" name="keyword" className="searchText" placeholder="Type Something..." />
            </fieldset>
          </div>
          <div className="col-lg-3">
            <fieldset>
              <select name="category" className="form-select" aria-label="Category">
                <option>All Categories</option>
                <option>Music</option>
                <option>Digital</option>
                <option>Blockchain</option>
                <option>Virtual</option>
              </select>
            </fieldset>
          </div>
          <div className="col-lg-3">
            <fieldset>
              <select name="availability" className="form-select" aria-label="Availability">
                <option>Available</option>
                <option>Ending Soon</option>
                <option>Coming Soon</option>
                <option>Closed</option>
              </select>
            </fieldset>
          </div>
          <div className="col-lg-2">
            <fieldset>
              <button className="main-button">Search</button>
            </fieldset>
          </div>
        </div>
      </form>
    </div>
  )
}

function DoubleDiscoverItem() {
  return (
    <div className="col-lg-6">
      <div className="item">
        <div className="row">
          <div className="col-lg-12">
            <span className="banner">Double Item</span>
          </div>
          {[
            ['Mutant Ape Bored', discover01],
            ['His Other Half', discover02],
          ].map(([title, image]) => (
            <div className="col-lg-6 col-sm-6" key={title}>
              <AuthorAvatar />
              <img src={image} alt="" />
              <h4>{title}</h4>
            </div>
          ))}
          <DiscoverStats bid="8.16 ETH" category="Digital Art" collection="2/2" ends="25th Nov" />
          <DiscoverButton />
        </div>
      </div>
    </div>
  )
}

function SingleDiscoverItem({ item }) {
  const [title, image, bid, ends] = item

  return (
    <div className="col-lg-3">
      <div className="item">
        <div className="row">
          <div className="col-lg-12">
            <AuthorAvatar />
            <img src={image} alt="" />
            <h4>{title}</h4>
          </div>
          <div className="col-lg-12">
            <div className="line-dec"></div>
            <div className="row">
              <div className="col-6">
                <span>
                  Current Bid: <br /> <strong>{bid}</strong>
                </span>
              </div>
              <div className="col-6">
                <span>
                  Ends In: <br /> <strong>{ends}</strong>
                </span>
              </div>
            </div>
          </div>
          <DiscoverButton />
        </div>
      </div>
    </div>
  )
}

function DiscoverStats({ bid, category, collection, ends }) {
  return (
    <div className="col-lg-12">
      <div className="line-dec"></div>
      <div className="row">
        {[
          ['Current Bid:', bid],
          ['Category:', category],
          ['Collection:', collection],
          ['Ends In:', ends],
        ].map(([label, value]) => (
          <div className="col-lg-3 col-sm-6" key={label}>
            <span>
              {label} <br /> <strong>{value}</strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function DiscoverButton() {
  return (
    <div className="col-lg-12">
      <div className="main-button">
        <a href="#details">View Details</a>
      </div>
    </div>
  )
}

function TopSeller() {
  return (
    <section className="top-seller" id="author">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-heading">
              <div className="line-dec"></div>
              <h2>Our Top Sellers This Week.</h2>
            </div>
          </div>
          {sellers.map(([name, image, amount], index) => (
            <div className="col-lg-3 col-sm-6" key={`${name}-${index}`}>
              <div className="item">
                <h4>{index + 1}.</h4>
                <img src={image} alt="" />
                <h6>
                  {name}
                  <br />
                  <a href="#author">{amount}</a>
                </h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SectionHeading({ title, highlight, suffix }) {
  return (
    <div className="col-lg-12">
      <div className="section-heading">
        <div className="line-dec"></div>
        <h2>
          {title} <em>{highlight}</em> {suffix}
        </h2>
      </div>
    </div>
  )
}

function Author() {
  return (
    <span className="author">
      <img src={author} alt="" />
      <h6>
        Liberty Artist
        <br />
        <a href="#author">@libertyart</a>
      </h6>
    </span>
  )
}

function AuthorAvatar() {
  return (
    <span className="author">
      <img src={author} alt="" />
    </span>
  )
}

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <p>
              Copyright © 2022 <a href="/">Liberty</a> NFT Marketplace Co., Ltd. All
              rights reserved. Designed by{' '}
              <a title="HTML CSS Templates" rel="sponsored" href="https://templatemo.com" target="_blank">
                TemplateMo
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default App
