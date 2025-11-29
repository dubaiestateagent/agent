import Header from '@/components/Header';
import Footer from '@/components/Footer'
export default function Home() {
    return (
        <>
            <Header />

            <section className="page-header">
                <div className="container">
                    <h1 className="page-title">All Properties</h1>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item"><a href="index.html">Home</a></li>
                            <li className="breadcrumb-item" aria-current="page">Properties</li>
                        </ol>
                    </nav>
                </div>
            </section>

            <section className="filter-section">
                <div className="container">
                    <div className="search-container">
                        <form className="search-form">
                            <div className="form-group">
                                <label htmlFor="location">Location</label>
                                <input type="text" className="form-control" id="location" placeholder="Enter city, neighborhood" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="property-type">Property Type</label>
                                <select className="form-control" id="property-type">
                                    <option value selected disabled>Select Type</option>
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
                                    <option value selected disabled>Select Range</option>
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
                                    <option value selected disabled>Any</option>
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
            <section className="results-section">
                <div className="container">
                    <div className="results-header">
                        <div className="results-count">Showing <span>12</span> Properties</div>
                        <div className="sort-dropdown">
                            <div className="sort-btn" id="sortBtn">
                                <span>Sort By:</span>
                                <span id="sortValue">Featured</span>
                                <i className="fas fa-chevron-down" />
                            </div>
                            <div className="sort-menu" id="sortMenu">
                                <div className="sort-item" data-value="featured">Featured</div>
                                <div className="sort-item" data-value="price-low">Price: Low to High</div>
                                <div className="sort-item" data-value="price-high">Price: High to Low</div>
                                <div className="sort-item" data-value="newest">Newest First</div>
                                <div className="sort-item" data-value="size">Size: Large to Small</div>
                            </div>
                        </div>
                    </div>
                    <div className="row g-4">
                        <div className="col-md-6 col-lg-4">
                            <div className="card property-card">
                                <div className="position-relative">
                                    <img src="https://picsum.photos/seed/luxestate-prop1/600/400.jpg" className="property-img" alt="Luxury Villa" />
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
                                <div className="position-relative">
                                    <img src="https://picsum.photos/seed/luxestate-prop2/600/400.jpg" className="property-img" alt="Modern Apartment" />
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
                                <div className="position-relative">
                                    <img src="https://picsum.photos/seed/luxestate-prop3/600/400.jpg" className="property-img" alt="Suburban House" />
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
                                <div className="position-relative">
                                    <img src="https://picsum.photos/seed/luxestate-prop4/600/400.jpg" className="property-img" alt="Penthouse" />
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
                                <div className="position-relative">
                                    <img src="https://picsum.photos/seed/luxestate-prop5/600/400.jpg" className="property-img" alt="Beach House" />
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
                                <div className="position-relative">
                                    <img src="https://picsum.photos/seed/luxestate-prop6/600/400.jpg" className="property-img" alt="Mountain Cabin" />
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
                        <div className="col-md-6 col-lg-4">
                            <div className="card property-card">
                                <div className="position-relative">
                                    <img src="https://picsum.photos/seed/luxestate-prop7/600/400.jpg" className="property-img" alt="City Condo" />
                                    <div className="property-favorite">
                                        <i className="far fa-heart" />
                                    </div>
                                </div>
                                <div className="card-body">
                                    <h3 className="property-title">Urban City Condo</h3>
                                    <p className="property-location"><i className="fas fa-map-marker-alt" /> Chicago, IL</p>
                                    <div className="property-features">
                                        <div className="feature"><i className="fas fa-bed" /> 2 Beds</div>
                                        <div className="feature"><i className="fas fa-bath" /> 2 Baths</div>
                                        <div className="feature"><i className="fas fa-ruler-combined" /> 1,200 sqft</div>
                                    </div>
                                    <div className="property-price">$650,000 <span>/per property</span></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4">
                            <div className="card property-card">
                                <div className="position-relative">
                                    <img src="https://picsum.photos/seed/luxestate-prop8/600/400.jpg" className="property-img" alt="Country Estate" />
                                    <span className="property-badge">Hot Deal</span>
                                    <div className="property-favorite">
                                        <i className="far fa-heart" />
                                    </div>
                                </div>
                                <div className="card-body">
                                    <h3 className="property-title">Elegant Country Estate</h3>
                                    <p className="property-location"><i className="fas fa-map-marker-alt" /> Nashville, TN</p>
                                    <div className="property-features">
                                        <div className="feature"><i className="fas fa-bed" /> 6 Beds</div>
                                        <div className="feature"><i className="fas fa-bath" /> 5 Baths</div>
                                        <div className="feature"><i className="fas fa-ruler-combined" /> 5,500 sqft</div>
                                    </div>
                                    <div className="property-price">$1,850,000 <span>/per property</span></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4">
                            <div className="card property-card">
                                <div className="position-relative">
                                    <img src="https://picsum.photos/seed/luxestate-prop9/600/400.jpg" className="property-img" alt="Lake House" />
                                    <div className="property-favorite">
                                        <i className="far fa-heart" />
                                    </div>
                                </div>
                                <div className="card-body">
                                    <h3 className="property-title">Serene Lake House</h3>
                                    <p className="property-location"><i className="fas fa-map-marker-alt" /> Lake Tahoe, CA</p>
                                    <div className="property-features">
                                        <div className="feature"><i className="fas fa-bed" /> 4 Beds</div>
                                        <div className="feature"><i className="fas fa-bath" /> 3 Baths</div>
                                        <div className="feature"><i className="fas fa-ruler-combined" /> 3,000 sqft</div>
                                    </div>
                                    <div className="property-price">$1,350,000 <span>/per property</span></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4">
                            <div className="card property-card">
                                <div className="position-relative">
                                    <img src="https://picsum.photos/seed/luxestate-prop10/600/400.jpg" className="property-img" alt="Historic Townhouse" />
                                    <span className="property-badge">Historic</span>
                                    <div className="property-favorite">
                                        <i className="far fa-heart" />
                                    </div>
                                </div>
                                <div className="card-body">
                                    <h3 className="property-title">Historic Townhouse</h3>
                                    <p className="property-location"><i className="fas fa-map-marker-alt" /> Boston, MA</p>
                                    <div className="property-features">
                                        <div className="feature"><i className="fas fa-bed" /> 3 Beds</div>
                                        <div className="feature"><i className="fas fa-bath" /> 2 Baths</div>
                                        <div className="feature"><i className="fas fa-ruler-combined" /> 2,100 sqft</div>
                                    </div>
                                    <div className="property-price">$1,150,000 <span>/per property</span></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4">
                            <div className="card property-card">
                                <div className="position-relative">
                                    <img src="https://picsum.photos/seed/luxestate-prop11/600/400.jpg" className="property-img" alt="Desert Villa" />
                                    <div className="property-favorite">
                                        <i className="far fa-heart" />
                                    </div>
                                </div>
                                <div className="card-body">
                                    <h3 className="property-title">Modern Desert Villa</h3>
                                    <p className="property-location"><i className="fas fa-map-marker-alt" /> Scottsdale, AZ</p>
                                    <div className="property-features">
                                        <div className="feature"><i className="fas fa-bed" /> 4 Beds</div>
                                        <div className="feature"><i className="fas fa-bath" /> 4 Baths</div>
                                        <div className="feature"><i className="fas fa-ruler-combined" /> 3,800 sqft</div>
                                    </div>
                                    <div className="property-price">$1,450,000 <span>/per property</span></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4">
                            <div className="card property-card">
                                <div className="position-relative">
                                    <img src="https://picsum.photos/seed/luxestate-prop12/600/400.jpg" className="property-img" alt="Loft Apartment" />
                                    <span className="property-badge">Trending</span>
                                    <div className="property-favorite">
                                        <i className="far fa-heart" />
                                    </div>
                                </div>
                                <div className="card-body">
                                    <h3 className="property-title">Industrial Loft Apartment</h3>
                                    <p className="property-location"><i className="fas fa-map-marker-alt" /> Portland, OR</p>
                                    <div className="property-features">
                                        <div className="feature"><i className="fas fa-bed" /> 2 Beds</div>
                                        <div className="feature"><i className="fas fa-bath" /> 1 Bath</div>
                                        <div className="feature"><i className="fas fa-ruler-combined" /> 1,300 sqft</div>
                                    </div>
                                    <div className="property-price">$550,000 <span>/per property</span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="pagination-container">
                        <div className="pagination">
                            <div className="page-item"><i className="fas fa-chevron-left" /></div>
                            <div className="page-item active">1</div>
                            <div className="page-item">2</div>
                            <div className="page-item">3</div>
                            <div className="page-item"><i className="fas fa-chevron-right" /></div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}
