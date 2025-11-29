import Header from '@/components/Header';
import Footer from '@/components/Footer'
export default function Home() {
	return (
		<>
			
			<Header />

			<section className="hero-section">
				<div className="hero-overlay" />
				<div className="hero-content">
					<h1 className="hero-title">Find Your Dream Home</h1>
					<p className="hero-subtitle">Discover the perfect property from our exclusive collection of luxury homes</p>
					<div className="search-container">
						<form className="search-form">
							<div className="form-group">
								<label htmlFor="location">Location</label>
								<input type="text" className="form-control" id="location" placeholder="Enter city, neighborhood" />
							</div>
							<div className="form-group">
								<label htmlFor="property-type">Property Type</label>
								<select className="form-control" id="property-type">
									<option>--- Select Type ---</option>
									<option value="apartment">Apartment</option>
									<option value="house">House</option>
									<option value="villa">Villa</option>
									<option value="condo">Condo</option>
									<option value="townhouse">Townhouse</option>
								</select>
							</div>
							<div className="form-group">
								<label htmlFor="price-range">Price Range</label>
								<select className="form-control" id="price-range">
									<option value>Select Range</option>
									<option value="0-250000">$0 - $250,000</option>
									<option value="250000-500000">$250,000 - $500,000</option>
									<option value="500000-750000">$500,000 - $750,000</option>
									<option value="750000-1000000">$750,000 - $1,000,000</option>
									<option value="1000000+">$1,000,000+</option>
								</select>
							</div>
							<div className="form-group">
								<label htmlFor="bedrooms">Bedrooms</label>
								<select className="form-control" id="bedrooms">
									<option value>Any</option>
									<option value={1}>1</option>
									<option value={2}>2</option>
									<option value={3}>3</option>
									<option value={4}>4</option>
									<option value="5+">5+</option>
								</select>
							</div>
							<button type="submit" className="btn-search">Search</button>
						</form>
					</div>
				</div>
			</section>

			<section className="content-section">
				<div className="container">
					<h2 className="section-title">Popular Searches</h2>
					<p className="section-subtitle">Explore our most sought-after properties in prime locations</p>
					<div className="row g-4">
						<div className="col-md-6 col-lg-4">
							<div className="card property-card">
								<div className="property-img-container">
									<img src="https://picsum.photos/seed/luxestate-property1/600/400.jpg" className="property-img" alt="Luxury Villa" />
									<span className="property-badge">Featured</span>
									<div className="property-favorite">
										<i className="far fa-heart" />
									</div>
								</div>
								<div className="card-body">
									<h3 className="property-title">Luxury Villa with Ocean View</h3>
									<p className="property-location"><i className="fas fa-map-marker-alt" /> Miami Beach, FL</p>
									<div className="property-features">
										<div className="feature"><i className="fas fa-bed" /> 4 Beds</div>
										<div className="feature"><i className="fas fa-bath" /> 3 Baths</div>
										<div className="feature"><i className="fas fa-ruler-combined" /> 3,200 sqft</div>
									</div>
									<div className="property-price">$1,250,000 <span>/per property</span></div>
								</div>
							</div>
						</div>
						<div className="col-md-6 col-lg-4">
							<div className="card property-card">
								<div className="property-img-container">
									<img src="https://picsum.photos/seed/luxestate-property2/600/400.jpg" className="property-img" alt="Modern Apartment" />
									<span className="property-badge">New</span>
									<div className="property-favorite">
										<i className="far fa-heart" />
									</div>
								</div>
								<div className="card-body">
									<h3 className="property-title">Modern Downtown Apartment</h3>
									<p className="property-location"><i className="fas fa-map-marker-alt" /> New York, NY</p>
									<div className="property-features">
										<div className="feature"><i className="fas fa-bed" /> 2 Beds</div>
										<div className="feature"><i className="fas fa-bath" /> 2 Baths</div>
										<div className="feature"><i className="fas fa-ruler-combined" /> 1,500 sqft</div>
									</div>
									<div className="property-price">$850,000 <span>/per property</span></div>
								</div>
							</div>
						</div>
						<div className="col-md-6 col-lg-4">
							<div className="card property-card">
								<div className="property-img-container">
									<img src="https://picsum.photos/seed/luxestate-property3/600/400.jpg" className="property-img" alt="Suburban House" />
									<div className="property-favorite">
										<i className="far fa-heart" />
									</div>
								</div>
								<div className="card-body">
									<h3 className="property-title">Spacious Suburban House</h3>
									<p className="property-location"><i className="fas fa-map-marker-alt" /> Austin, TX</p>
									<div className="property-features">
										<div className="feature"><i className="fas fa-bed" /> 5 Beds</div>
										<div className="feature"><i className="fas fa-bath" /> 4 Baths</div>
										<div className="feature"><i className="fas fa-ruler-combined" /> 4,200 sqft</div>
									</div>
									<div className="property-price">$950,000 <span>/per property</span></div>
								</div>
							</div>
						</div>
						<div className="col-md-6 col-lg-4">
							<div className="card property-card">
								<div className="property-img-container">
									<img src="https://picsum.photos/seed/luxestate-property4/600/400.jpg" className="property-img" alt="Penthouse" />
									<span className="property-badge">Exclusive</span>
									<div className="property-favorite">
										<i className="far fa-heart" />
									</div>
								</div>
								<div className="card-body">
									<h3 className="property-title">Luxury Penthouse Suite</h3>
									<p className="property-location"><i className="fas fa-map-marker-alt" /> San Francisco, CA</p>
									<div className="property-features">
										<div className="feature"><i className="fas fa-bed" /> 3 Beds</div>
										<div className="feature"><i className="fas fa-bath" /> 3 Baths</div>
										<div className="feature"><i className="fas fa-ruler-combined" /> 2,800 sqft</div>
									</div>
									<div className="property-price">$2,100,000 <span>/per property</span></div>
								</div>
							</div>
						</div>
						<div className="col-md-6 col-lg-4">
							<div className="card property-card">
								<div className="property-img-container">
									<img src="https://picsum.photos/seed/luxestate-property5/600/400.jpg" className="property-img" alt="Beach House" />
									<div className="property-favorite">
										<i className="far fa-heart" />
									</div>
								</div>
								<div className="card-body">
									<h3 className="property-title">Coastal Beach House</h3>
									<p className="property-location"><i className="fas fa-map-marker-alt" /> Malibu, CA</p>
									<div className="property-features">
										<div className="feature"><i className="fas fa-bed" /> 4 Beds</div>
										<div className="feature"><i className="fas fa-bath" /> 3 Baths</div>
										<div className="feature"><i className="fas fa-ruler-combined" /> 3,500 sqft</div>
									</div>
									<div className="property-price">$3,500,000 <span>/per property</span></div>
								</div>
							</div>
						</div>
						<div className="col-md-6 col-lg-4">
							<div className="card property-card">
								<div className="property-img-container">
									<img src="https://picsum.photos/seed/luxestate-property6/600/400.jpg" className="property-img" alt="Mountain Cabin" />
									<span className="property-badge">Reduced</span>
									<div className="property-favorite">
										<i className="far fa-heart" />
									</div>
								</div>
								<div className="card-body">
									<h3 className="property-title">Mountain Retreat Cabin</h3>
									<p className="property-location"><i className="fas fa-map-marker-alt" /> Aspen, CO</p>
									<div className="property-features">
										<div className="feature"><i className="fas fa-bed" /> 3 Beds</div>
										<div className="feature"><i className="fas fa-bath" /> 2 Baths</div>
										<div className="feature"><i className="fas fa-ruler-combined" /> 2,200 sqft</div>
									</div>
									<div className="property-price">$1,750,000 <span>/per property</span></div>
								</div>
							</div>
						</div>
					</div>
					<div className="text-center mt-5">
						<a href="properties.html" className="btn-cta">View All Properties</a>
					</div>
				</div>
			</section>

			<section className="cta-section">
				<div className="container">
					<h2 className="cta-title">Looking to Sell Your Property?</h2>
					<p className="cta-subtitle">List your property with us and reach thousands of potential buyers. Our expert team
						will help you get the best value for your property.</p>
					<button className="btn-cta">List Your Property</button>
				</div>
			</section>

			<Footer />




		</>
	);
}
