import Link from "next/link";
import "./fundodo.css";
import Image from "next/image";
export default function about(){
  return <div className="continer" >
          <header >
           <div className="logo">fundodo</div>
    
          <div className="auth-buttons">
          <Link href="/signin">
          <button  className="signin">signin</button>
          </Link>
          <Link href="/signup">
           <button  className="signup">signup</button>
           </Link>
           </div>
           </header>
             
  <section className="hero">
    <Image src="/hero.jpg" alt="Hero Image" width={500} height={300} />
   </section>
  <section className="about">
    <h2>About Us</h2>
    <p>
      We are committed to providing valuable content and tools for learners worldwide. 
      Our mission is to make knowledge accessible, engaging, and practical.
    </p>
  </section>

  <section className="cards">
    <div className="cards">
      <Image src="/service.jpg" alt="Service 1" width={500} height={300}  />
      <h3>Our Services</h3>
      <p>We offer a variety of services tailored to your needs.</p>
    </div>
   
    <div className="cards">
      <Image src="/pparnxoxo-5OPgIg1D_h0-unsplash.jpg" alt="Projects" width={500} height={300} />
      <h3>Projects</h3>
      <p>Explore our latest projects and see our work in action.</p>
    </div>
    <div className="cards">
      <Image src="/service.jpg" alt="Contact" width={500} height={300} />
      <h3>Contact Us</h3>
      <p>Get in touch for collaborations or inquiries.</p>
    </div>
  </section>
        <footer >
           <p>&copy; 2025 fundodo | All Rights Reserved</p>
           </footer>
   </div>
}

