import React from 'react';
import { Header } from './Header';
import { Hero } from './Hero';
import { Trust } from './Trust';
import { Framework } from './Framework';
import { Featured } from './Featured';
import { Intelligence } from './Intelligence';
import { About } from './About';
import { WhyChooseUs } from './WhyChooseUs';
import { FinalCTA } from './CTA';
import { Footer } from './Footer';



export const Landing = () => {
  return (
    <div>
      <Header />
    <Hero/>
      <Trust/>
      <Framework/>
      <Featured/>
      <Intelligence/>
    <About/>
    <WhyChooseUs/>
  <FinalCTA/>
  <Footer/>
    </div>
  );
};