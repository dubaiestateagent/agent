import Header from '@/components/Header';
import Footer from '@/components/Footer'
export default function Home() {
    return (
        <>
            <Header />

            <section className="page-header">
                <div className="container">
                    <h1 className="page-title">Property Details</h1>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item"><a href="index.html">Home</a></li>
                            <li className="breadcrumb-item"><a href="properties.html">Properties</a></li>
                            <li className="breadcrumb-item active" aria-current="page">Property Details</li>
                        </ol>
                    </nav>
                </div>
            </section>


            <section className="property-details">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="property-header">
                                <h1 className="property-title">Luxury Villa with Ocean View</h1>
                                <p className="property-location"><i className="fas fa-map-marker-alt" /> Miami Beach, FL</p>
                                <div className="property-price">$1,250,000 <span>/per property</span></div>
                            </div>
                            <div className="image-gallery">
                                <div className="main-image-container">
                                    <img src="https://picsum.photos/seed/luxestate-detail-main/1200/800.jpg" alt="Property Main Image" className="main-image" id="mainImage" />
                                </div>
                            </div>
                            <div className="property-description">
                                <h2 className="section-title">Description</h2>
                                <div className="description-text">
                                    <p>
                                        Experience luxury living at its finest in this stunning oceanfront villa located in the prestigious Miami Beach area. This exquisite property offers breathtaking panoramic views of the Atlantic Ocean from every room, creating a serene and tranquil atmosphere that is perfect for both relaxation and entertainment.
                                    </p>
                                    <p>
                                        The villa features four spacious bedrooms, each with its own en-suite bathroom, providing ultimate privacy and comfort for you and your guests. The master suite is a true retreat, complete with a private balcony overlooking the ocean, a walk-in closet, and a spa-like bathroom with a soaking tub and separate shower.
                                    </p>
                                    <p>
                                        The open-concept living area is designed for seamless indoor-outdoor living, with floor-to-ceiling glass doors that open to a expansive terrace and infinity pool. The gourmet kitchen is equipped with top-of-the-line appliances, custom cabinetry, and a large center island, making it a chef's dream.
                                    </p>
                                    <p>
                                        Additional features include a home theater, wine cellar, gym, and a three-car garage. The property is located in a gated community with 24/7 security and offers access to a private beach, tennis courts, and a clubhouse. This is a rare opportunity to own a piece of paradise in one of Miami's most sought-after locations.
                                    </p>
                                </div>
                            </div>
                            <div className="property-location-map">
                                <h2 className="section-title">Location</h2>
                                <div className="map-container">
                                    <div className="map-placeholder">
                                        <i className="fas fa-map-marked-alt" />
                                        <p>Interactive Map</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="property-features">
                                <h2 className="features-title">Property Features</h2>
                                <div className="features-grid">
                                    <div className="feature-item">
                                        <div className="feature-icon">
                                            <i className="fas fa-bed" />
                                        </div>
                                        <div className="feature-text">
                                            <strong>4</strong>
                                            Bedrooms
                                        </div>
                                    </div>
                                    <div className="feature-item">
                                        <div className="feature-icon">
                                            <i className="fas fa-bath" />
                                        </div>
                                        <div className="feature-text">
                                            <strong>3</strong>
                                            Bathrooms
                                        </div>
                                    </div>
                                    <div className="feature-item">
                                        <div className="feature-icon">
                                            <i className="fas fa-ruler-combined" />
                                        </div>
                                        <div className="feature-text">
                                            <strong>3,200</strong>
                                            sqft
                                        </div>
                                    </div>
                                    <div className="feature-item">
                                        <div className="feature-icon">
                                            <i className="fas fa-car" />
                                        </div>
                                        <div className="feature-text">
                                            <strong>3</strong>
                                            Garage
                                        </div>
                                    </div>
                                    <div className="feature-item">
                                        <div className="feature-icon">
                                            <i className="fas fa-calendar" />
                                        </div>
                                        <div className="feature-text">
                                            <strong>2018</strong>
                                            Year Built
                                        </div>
                                    </div>
                                    <div className="feature-item">
                                        <div className="feature-icon">
                                            <i className="fas fa-home" />
                                        </div>
                                        <div className="feature-text">
                                            <strong>Villa</strong>
                                            Property Type
                                        </div>
                                    </div>
                                    <div className="feature-item">
                                        <div className="feature-icon">
                                            <i className="fas fa-thermometer-half" />
                                        </div>
                                        <div className="feature-text">
                                            <strong>Yes</strong>
                                            Air Conditioning
                                        </div>
                                    </div>
                                    <div className="feature-item">
                                        <div className="feature-icon">
                                            <i className="fas fa-swimming-pool" />
                                        </div>
                                        <div className="feature-text">
                                            <strong>Yes</strong>
                                            Swimming Pool
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="agent-section">
                                <h2 className="features-title">Listed By</h2>
                                <div className="agent-header">
                                    <img src="https://picsum.photos/seed/luxestate-agent/200/200.jpg" alt="Agent" className="agent-image" />
                                    <div className="agent-info">
                                        <h3>Sarah Johnson</h3>
                                        <p>Senior Real Estate Agent</p>
                                        <div className="agent-rating">
                                            <i className="fas fa-star star" />
                                            <i className="fas fa-star star" />
                                            <i className="fas fa-star star" />
                                            <i className="fas fa-star star" />
                                            <i className="fas fa-star star" />
                                            <span>(4.9)</span>
                                        </div>
                                        <div className="agent-contact">
                                            <button className="contact-btn contact-btn-primary">
                                                <i className="fas fa-phone" /> Call
                                            </button>
                                            <button className="contact-btn contact-btn-outline">
                                                <i className="fas fa-envelope" /> Email
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="similar-properties">
                        <h2 className="section-title">Similar Properties</h2>
                        <div className="row g-4">
                            <div className="col-md-6 col-lg-4">
                                <div className="card property-card">
                                    <div className="property-img-container">
                                        <img src="https://picsum.photos/seed/luxestate-similar1/600/400.jpg" className="property-img" alt="Similar Property 1" />
                                        <span className="property-badge">Featured</span>
                                    </div>
                                    <div className="card-body">
                                        <h3 className="property-title">Modern Beachfront Condo</h3>
                                        <p className="property-location"><i className="fas fa-map-marker-alt" /> Miami Beach, FL</p>
                                        <div className="property-features">
                                            <div className="feature"><i className="fas fa-bed" /> 3 Beds</div>
                                            <div className="feature"><i className="fas fa-bath" /> 2 Baths</div>
                                            <div className="feature"><i className="fas fa-ruler-combined" /> 2,100 sqft</div>
                                        </div>
                                        <div className="property-price">$950,000 <span>/per property</span></div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6 col-lg-4">
                                <div className="card property-card">
                                    <div className="property-img-container">
                                        <img src="https://picsum.photos/seed/luxestate-similar2/600/400.jpg" className="property-img" alt="Similar Property 2" />
                                    </div>
                                    <div className="card-body">
                                        <h3 className="property-title">Luxury Waterfront Home</h3>
                                        <p className="property-location"><i className="fas fa-map-marker-alt" /> Fort Lauderdale, FL</p>
                                        <div className="property-features">
                                            <div className="feature"><i className="fas fa-bed" /> 5 Beds</div>
                                            <div className="feature"><i className="fas fa-bath" /> 4 Baths</div>
                                            <div className="feature"><i className="fas fa-ruler-combined" /> 4,500 sqft</div>
                                        </div>
                                        <div className="property-price">$1,450,000 <span>/per property</span></div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6 col-lg-4">
                                <div className="card property-card">
                                    <div className="property-img-container">
                                        <img src="https://picsum.photos/seed/luxestate-similar3/600/400.jpg" className="property-img" alt="Similar Property 3" />
                                        <span className="property-badge">New</span>
                                    </div>
                                    <div className="card-body">
                                        <h3 className="property-title">Ocean View Penthouse</h3>
                                        <p className="property-location"><i className="fas fa-map-marker-alt" /> Key Biscayne, FL</p>
                                        <div className="property-features">
                                            <div className="feature"><i className="fas fa-bed" /> 3 Beds</div>
                                            <div className="feature"><i className="fas fa-bath" /> 3 Baths</div>
                                            <div className="feature"><i className="fas fa-ruler-combined" /> 2,800 sqft</div>
                                        </div>
                                        <div className="property-price">$1,350,000 <span>/per property</span></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>




            <Footer />
        </>
    );
}
