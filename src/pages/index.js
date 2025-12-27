import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <>
      {/* RAG Chatbot Widget UI */}
      <div 
        onClick={() => alert("RAG Chatbot Initializing...")}
        style={{
          position: 'fixed', 
          bottom: '30px', 
          right: '30px', 
          backgroundColor: '#25c2a0', 
          color: 'white', 
          padding: '15px 25px', 
          borderRadius: '50px', 
          fontWeight: 'bold',
          boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
          zIndex: 1000,
          cursor: 'pointer',
          border: 'none'
        }}>
        💬 Ask Physical AI (RAG)
      </div>

      <header className={clsx('hero hero--primary', styles.heroBanner)}>
        <div className="container">
          <Heading as="h1" className="hero__title">
            {siteConfig.title}
          </Heading>
          <p className="hero__subtitle">Bridging the gap between the digital brain and the physical body </p>
          <div className={styles.buttons}>
            <Link
              className="button button--secondary button--lg"
              to="/docs/intro">
              Explore Textbook - Start Here 🚀
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title}`}
      description="Textbook for Physical AI & Humanoid Robotics">
      <HomepageHeader />
      <main>
        <section style={{padding: '40px 0', textAlign: 'center'}}>
          <div className="container">
            <h2>Course Modules</h2>
            <div className="row" style={{marginTop: '30px'}}>
              <div className="col col--3">
                <h3>ROS 2</h3>
                <p>The Robotic Nervous System </p>
              </div>
              <div className="col col--3">
                <h3>Digital Twin</h3>
                <p>Gazebo & Unity Physics </p>
              </div>
              <div className="col col--3">
                <h3>AI Brain</h3>
                <p>NVIDIA Isaac Platform</p>
              </div>
              <div className="col col--3">
                <h3>VLA Models</h3>
                <p>Vision-Language-Action </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}