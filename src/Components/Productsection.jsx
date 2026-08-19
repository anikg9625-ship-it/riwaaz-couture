import React from 'react'
import {
  Heart,
  ShoppingBag,
  Star
} from 'lucide-react'
import '../CSS/Productsection.css'

import lahnga1 from '../assets/Images/lahnga1.jpg'
import lahnga2 from '../assets/Images/lahnga2.jpg'
import lahnga3 from '../assets/Images/lahnga3.jpg'
import lahnga4 from '../assets/Images/lahnga4.jpg'
import lahnga5 from '../assets/Images/lahnga5.jpg'
import lahnga6 from '../assets/Images/lahnga6.jpg'
import lahnga7 from '../assets/Images/lahnga7.jpg'
import lahnga8 from '../assets/Images/lahnga8.jpg'
import lahnga9 from '../assets/Images/lahnga9.jpg'
import lahnga10 from '../assets/Images/lahnga10.jpg'
import lahnga11 from '../assets/Images/lahnga11.jpg'
import lahnga12 from '../assets/Images/lahnga12.jpg'
import lahnga13 from '../assets/Images/lahnga13.jpg'
import lahnga14 from '../assets/Images/lahnga14.jpg'
import lahnga15 from '../assets/Images/lahnga15.jpg'
import lahnga16 from '../assets/Images/lahnga16.png'
import lahnga17 from '../assets/Images/lahnga17.jpg'
import lahnga18 from '../assets/Images/lahnga18.jpg'
import lahnga19 from '../assets/Images/lahnga19.jpg'
import lahnga20 from '../assets/Images/lahnga20.png'
import lahnga21 from '../assets/Images/lahnga21.jpg'
import lahnga22 from '../assets/Images/lahnga22.jpg'
import lahnga23 from '../assets/Images/lahnga23.jpg'
import lahnga24 from '../assets/Images/lahnga24.jpg'
import lahnga25 from '../assets/Images/lahnga25.jpg'
import lahnga26 from '../assets/Images/lahnga26.jpg'
import lahnga27 from '../assets/Images/lahnga27.jpg'
import lahnga28 from '../assets/Images/lahnga28.jpg'
import lahnga29 from '../assets/Images/lahnga29.jpg'
import lahnga30 from '../assets/Images/lahnga30.jpg'

const Productsection = () => {

  const Products = [
    { id: 1, title: "A-Line Lehenga", image: lahnga1, price: 12500 },
  { id: 2, title: "Flared / Circular Lehenga", image: lahnga2, price: 15800 },
  { id: 3, title: "Mermaid / Fish Cut Lehenga", image: lahnga3, price: 18200 },
  { id: 4, title: "Panelled / Kalidar Lehenga", image: lahnga4, price: 21000 },
  { id: 5, title: "Sharara Cut Lehenga", image: lahnga5, price: 24500 },
  { id: 6, title: "Straight Cut Lehenga", image: lahnga6, price: 13900 },
  { id: 7, title: "Jacket Style Lehenga", image: lahnga7, price: 16400 },
  { id: 8, title: "Double Flare Lehenga", image: lahnga8, price: 19800 },
  { id: 9, title: "Layered / Tiered Lehenga", image: lahnga9, price: 22300 },
  { id: 10, title: "Saree Style Lehenga", image: lahnga10, price: 25900 },
  { id: 11, title: "Velvet Bridal Lehenga", image: lahnga11, price: 28000 },
  { id: 12, title: "Silk Banarasi Lehenga", image: lahnga12, price: 14700 },
  { id: 13, title: "Chanderi Lehenga", image: lahnga13, price: 17500 },
  { id: 14, title: "Organza Floral Lehenga", image: lahnga14, price: 20400 },
  { id: 15, title: "Net Embroidery Lehenga", image: lahnga15, price: 23800 },
  { id: 16, title: "Georgette Designer Lehenga", image: lahnga16, price: 26200 },
  { id: 17, title: "Chiffon Light Lehenga", image: lahnga17, price: 29500 },
  { id: 18, title: "Mirror Work Lehenga", image: lahnga18, price: 31000 },
  { id: 19, title: "Gota Patti Lehenga", image: lahnga19, price: 11900 },
  { id: 20, title: "Zardozi Work Lehenga", image: lahnga20, price: 15300 },
  { id: 21, title: "Sequins Party Lehenga", image: lahnga21, price: 18900 },
  { id: 22, title: "Thread Work Lehenga", image: lahnga22, price: 21700 },
  { id: 23, title: "Chikankari Lehenga", image: lahnga23, price: 24900 },
  { id: 24, title: "Digital Print Lehenga", image: lahnga24, price: 27400 },
  { id: 25, title: "Bandhani / Bandhej Lehenga", image: lahnga25, price: 30500 },
  { id: 26, title: "Kanjivaram Silk Lehenga", image: lahnga26, price: 33000 },
  { id: 27, title: "High-Waist Lehenga", image: lahnga27, price: 16800 },
  { id: 28, title: "Asymmetrical Lehenga", image: lahnga28, price: 19200 },
  { id: 29, title: "Crop Top Style Lehenga", image: lahnga29, price: 22800 },
  { id: 30, title: "Anarkali Style Lehenga", image: lahnga30, price: 26500 }
  ]

  return (
    <section className="product-section">
      <div className="container">

        <div className="product-heading">
          <p className="section-subtitle">RIWAAZ COUTURE</p>
          <h2>Our Exclusive Collection</h2>
          <p className="section-description">
            Discover timeless elegance crafted for your most beautiful moments.
          </p>
          <div className="heading-line"></div>
        </div>

        <div className="row g-4">

          {Products.map((product) => (

            <div
              className="col-12 col-sm-6 col-md-4 col-lg-3"
              key={product.id}
            >

              <div className="product-card">

                <div className="product-image-box">

                  <img
                    src={product.image}
                    alt={product.title}
                    className="product-image"
                  />

                  <span className="product-tag">
                    New
                  </span>

                  <button className="wishlist-btn">
                    <Heart size={18} />
                  </button>

                  <div className="quick-view">
                    <button>
                      Quick View
                    </button>
                  </div>

                </div>

                <div className="product-info">

                  <div className="product-rating">
                    <Star size={13} fill="currentColor" />
                    <Star size={13} fill="currentColor" />
                    <Star size={13} fill="currentColor" />
                    <Star size={13} fill="currentColor" />
                    <Star size={13} fill="currentColor" />
                    <span>(5.0)</span>
                  </div>

                  <h3>{product.title}</h3>

                  <div className="product-bottom">

                    <p className="product-price">
                      ₹{product.price.toLocaleString('en-IN')}
                    </p>

                    <button className="bag-btn">
                      <ShoppingBag size={17} />
                      <span>Buy Now</span>
                    </button>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  )
}

export default Productsection