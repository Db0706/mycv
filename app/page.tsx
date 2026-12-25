'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { fetchGitHubContributions, type GitHubStats } from '@/lib/github';

export default function Portfolio() {
  const [githubData, setGithubData] = useState<GitHubStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Fetch live GitHub data
    const loadGitHubData = async () => {
      setIsLoading(true);
      try {
        const data = await fetchGitHubContributions();
        setGithubData(data);
      } catch {
        setGithubData(null);
      } finally {
        setIsLoading(false);
      }
    };

    loadGitHubData();

    // Fix iOS Safari bottom bar issue
    const setVH = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };

    setVH();
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', setVH);

    return () => {
      window.removeEventListener('resize', setVH);
      window.removeEventListener('orientationchange', setVH);
    };
  }, []);

  useEffect(() => {
    // Generate GitHub contribution graph from live data
    const generateContributionGraph = () => {
      if (!githubData) return;

      const graph = document.getElementById('contributionGraph');
      if (!graph) return;

      // Group contributions by week
      const weekGroups: Array<typeof githubData.contributions> = [];
      let currentWeek: typeof githubData.contributions = [];

      githubData.contributions.forEach((day, index) => {
        const dayOfWeek = new Date(day.date).getDay();

        if (dayOfWeek === 0 && currentWeek.length > 0) {
          weekGroups.push([...currentWeek]);
          currentWeek = [day];
        } else {
          currentWeek.push(day);
        }
      });

      if (currentWeek.length > 0) {
        weekGroups.push(currentWeek);
      }

      // Generate HTML
      let html = '<div style="display: flex; flex-direction: column; gap: 3px; font-size: 10px; color: #666; padding-right: 8px; justify-content: space-around; height: 91px;"><span>Mon</span><span>Wed</span><span>Fri</span></div>';

      weekGroups.forEach(week => {
        html += '<div style="display: flex; flex-direction: column; gap: 3px;">';
        week.forEach(day => {
          html += `<div class="contribution-day" data-level="${day.level}" title="${day.count} contributions on ${day.date}"></div>`;
        });
        // Pad with empty days if needed
        for (let i = week.length; i < 7; i++) {
          html += '<div class="contribution-day" data-level="0" title="No data"></div>';
        }
        html += '</div>';
      });

      graph.innerHTML = html;
    };

    if (githubData) {
      generateContributionGraph();
    }
  }, [githubData]);

  return (
    <>
      <style jsx global>{`
        * {
          font-family: var(--font-geist-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          box-sizing: border-box;
        }

        html {
          -webkit-text-size-adjust: 100%;
          -ms-text-size-adjust: 100%;
          width: 100%;
          max-width: 100vw;
          overflow-x: hidden;
        }

        body {
          background: #0a0a0a;
          color: #e5e5e5;
          width: 100%;
          max-width: 100vw;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          margin: 0;
          padding: 0;
        }

        main, section, div {
          max-width: 100%;
        }

        .contribution-day {
          width: 11px;
          height: 11px;
          border-radius: 2px;
        }

        .contribution-day[data-level="0"] { background: #1a1a1a; }
        .contribution-day[data-level="1"] { background: #ff6b35; opacity: 0.3; }
        .contribution-day[data-level="2"] { background: #ff6b35; opacity: 0.6; }
        .contribution-day[data-level="3"] { background: #ff6b35; opacity: 0.8; }
        .contribution-day[data-level="4"] { background: #ff6b35; }

        .project-badge-live {
          background: #ff6b35;
          color: white;
          padding: 4px 12px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 500;
        }

        .project-badge-repo {
          background: transparent;
          border: 1px solid #333;
          color: #999;
          padding: 4px 12px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 500;
        }

        .project-badge-repo:hover {
          border-color: #666;
          color: #e5e5e5;
        }

        .tool-tag {
          background: #1a1a1a;
          border: 1px solid #262626;
          padding: 6px 14px;
          border-radius: 6px;
          font-size: 13px;
          color: #999;
          transition: all 0.2s;
        }

        .tool-tag:hover {
          border-color: #333;
          color: #e5e5e5;
        }

        .focus-card {
          background: #0f0f0f;
          border: 1px solid #1a1a1a;
          border-radius: 8px;
          padding: 24px;
          transition: all 0.2s;
          max-width: 100%;
          overflow-wrap: break-word;
          word-wrap: break-word;
        }

        .focus-card:hover {
          border-color: #262626;
        }

        .status-growing { color: #ff6b35; background: rgba(255, 107, 53, 0.1); }
        .status-building { color: #ff6b35; background: rgba(255, 107, 53, 0.1); }
        .status-sharing { color: #ff6b35; background: rgba(255, 107, 53, 0.1); }

        .project-item {
          background: #0f0f0f;
          border: 1px solid #1a1a1a;
          border-radius: 8px;
          padding: 20px;
          transition: all 0.2s;
          max-width: 100%;
          overflow-wrap: break-word;
          word-wrap: break-word;
        }

        .project-item:hover {
          border-color: #262626;
        }

        .project-item > div {
          flex-wrap: wrap;
          gap: 12px;
        }

        .activity-item {
          background: #0f0f0f;
          border: 1px solid #1a1a1a;
          border-radius: 8px;
          padding: 16px;
          transition: all 0.2s;
        }

        .activity-item:hover {
          border-color: #262626;
        }

        .nav-link {
          color: #999;
          font-size: 13px;
          transition: color 0.2s;
        }

        .nav-link:hover {
          color: #e5e5e5;
        }

        /* Design system */
        .mono {
          font-family: var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace;
        }

        .kicker {
          font-family: var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 12px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #ff6b35;
          margin: 0;
        }

        .h2-xl {
          font-size: clamp(30px, 3.6vw, 42px);
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.1;
          color: #e5e5e5;
          margin: 10px 0 28px;
        }

        .hero-h1 {
          font-size: clamp(44px, 6.5vw, 76px);
          font-weight: 800;
          letter-spacing: -0.035em;
          line-height: 1.02;
          color: #f5f5f3;
          margin: 0;
        }

        .hero-grid::before {
          content: '';
          position: absolute;
          top: -200px;
          left: -160px;
          width: 720px;
          height: 720px;
          background: radial-gradient(circle, rgba(255, 107, 53, 0.13), transparent 65%);
          pointer-events: none;
          z-index: 0;
        }

        .hero-grid > * {
          position: relative;
          z-index: 1;
        }

        .hero-photo {
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 24px 90px rgba(255, 107, 53, 0.12), 0 8px 30px rgba(0, 0, 0, 0.6);
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #ff6b35;
          color: #16100b;
          font-weight: 650;
          font-size: 15px;
          padding: 13px 26px;
          border-radius: 10px;
          text-decoration: none;
          box-shadow: 0 6px 24px rgba(255, 107, 53, 0.25);
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        .btn-primary:hover {
          transform: translateY(-1px);
          box-shadow: 0 10px 32px rgba(255, 107, 53, 0.35);
        }

        .btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          color: #e5e5e5;
          font-weight: 650;
          font-size: 15px;
          padding: 13px 26px;
          border-radius: 10px;
          text-decoration: none;
          border: 1px solid #2c2c2c;
          transition: border-color 0.15s ease, background 0.15s ease;
        }

        .btn-ghost:hover {
          border-color: #4a4a4a;
          background: rgba(255, 255, 255, 0.03);
        }

        .social-row {
          display: flex;
          align-items: center;
          gap: 14px;
          font-size: 11px;
          letter-spacing: 0.12em;
          flex-wrap: wrap;
        }

        .social-row a {
          color: #8a8a8a;
          text-decoration: none;
          transition: color 0.15s ease;
        }

        .social-row a:hover {
          color: #ff6b35;
        }

        .social-row span {
          color: #3a3a3a;
        }

        .stat-strip {
          border-top: 1px solid #1a1a1a;
          border-bottom: 1px solid #1a1a1a;
          padding-top: 36px;
          padding-bottom: 36px;
          margin-bottom: 80px;
          background: #0c0c0e;
        }

        .stat-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 28px 40px;
        }

        .stat-num {
          font-size: clamp(30px, 3.4vw, 44px);
          font-weight: 700;
          color: #ff6b35;
          margin: 0;
          letter-spacing: -0.02em;
          font-variant-numeric: tabular-nums;
        }

        .stat-label {
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: #777;
          margin: 6px 0 0;
        }

        .contact-pill {
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 12px;
          letter-spacing: 0.1em;
          background: #ff6b35;
          color: #16100b;
          font-weight: 700;
          padding: 9px 18px;
          border-radius: 999px;
          text-decoration: none;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
          white-space: nowrap;
        }

        .contact-pill:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(255, 107, 53, 0.3);
        }

        .nav-link {
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 12px;
          letter-spacing: 0.08em;
        }

        .focus-card,
        .project-item,
        .activity-item,
        .pcard,
        .skills-grid > div {
          transition: transform 0.18s ease, border-color 0.18s ease;
        }

        .focus-card:hover,
        .project-item:hover,
        .pcard:hover,
        .skills-grid > div:hover {
          transform: translateY(-3px);
          border-color: #3b3b3f !important;
        }

        .cta-gradient {
          background: linear-gradient(120deg, #ff7a45 0%, #e85a20 100%) !important;
        }

        .footer-grid {
          display: grid;
          gap: 32px;
          grid-template-columns: 1fr;
        }

        .footer-grid a {
          color: #999;
          text-decoration: none;
          font-size: 13px;
          transition: color 0.15s ease;
        }

        .footer-grid a:hover {
          color: #ff6b35;
        }

        @media (min-width: 700px) {
          .stat-grid {
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          }

          .footer-grid {
            grid-template-columns: 2fr 1fr 1fr;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .focus-card,
          .project-item,
          .activity-item,
          .pcard,
          .skills-grid > div,
          .btn-primary,
          .btn-ghost,
          .contact-pill {
            transition: none;
          }
        }

        /* Full-bleed section bands */
        .band {
          width: 100vw;
          max-width: 100vw !important;
          margin-left: calc(50% - 50vw);
          padding: 64px max(24px, calc(50vw - 536px));
        }

        .band-raised {
          background: #0d0d0f;
          border-top: 1px solid #1a1a1a;
          border-bottom: 1px solid #1a1a1a;
        }

        .pitch-stage {
          margin-bottom: 44px;
        }

        .stage-label {
          font-family: var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: 11px;
          letter-spacing: 0.16em;
          color: #777;
          margin: 0 0 14px;
        }

        .pcard {
          background: #111113;
          border: 1px solid #1f1f22;
          border-radius: 10px;
          padding: 24px;
        }

        .pcard h3 {
          font-size: 17px;
          font-weight: 650;
          color: #e5e5e5;
          margin: 0 0 10px;
        }

        .pcard p {
          font-size: 15px;
          color: #999;
          line-height: 1.7;
          margin: 0;
        }

        .pcard.dark-card {
          background: #1a1a1f;
          border-color: #2a2a30;
        }

        .option-tiles {
          display: grid;
          gap: 16px;
        }

        .option .opt {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: rgba(255, 107, 53, 0.12);
          color: #ff6b35;
          font-weight: 700;
          font-size: 13px;
          margin-bottom: 12px;
        }

        .plist {
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .plist li {
          display: flex;
          gap: 10px;
          font-size: 15px;
          color: #999;
          line-height: 1.9;
          align-items: baseline;
        }

        .mark.yes { color: #4cbf7a; }
        .mark.no { color: #e0645c; }

        /* Desktop layout */
        @media (min-width: 1100px) {
          main {
            max-width: 1120px !important;
          }

          header > div {
            max-width: 1120px !important;
          }

          footer > div {
            max-width: 1120px !important;
          }

          .hero-grid {
            display: grid !important;
            grid-template-columns: 1fr 1fr;
            gap: 56px;
            align-items: center;
          }

          .hero-media {
            order: 2;
            margin-bottom: 0 !important;
          }

          .hero-copy {
            order: 1;
          }

          .option-tiles {
            grid-template-columns: repeat(3, 1fr);
          }

          .skills-grid {
            grid-template-columns: 1fr 1fr !important;
            align-items: start;
          }

          .cols-2 {
            grid-template-columns: 1fr 1fr !important;
            align-items: start;
          }

          .focus-groups {
            display: grid;
            column-gap: 32px;
          }
        }

        @media (max-width: 768px) {
          .band {
            padding-top: 40px;
            padding-bottom: 40px;
            padding-left: 16px;
            padding-right: 16px;
          }
        }

        /* Mobile Responsive Styles */
        @media (max-width: 768px) {
          * {
            max-width: 100vw;
          }

          main {
            padding: 40px 16px !important;
            max-width: 100vw !important;
            overflow-x: hidden !important;
          }

          header {
            max-width: 100vw !important;
          }

          header > div {
            padding: 12px 16px !important;
            max-width: 100vw !important;
          }

          .desktop-nav {
            display: none !important;
          }

          .email-button {
            padding: 10px 16px !important;
            font-size: 14px !important;
          }

          .email-button svg {
            width: 16px !important;
            height: 16px !important;
          }

          h1:not(.hero-h1) {
            font-size: 28px !important;
          }

          .hero-h1 {
            font-size: 40px !important;
          }

          section {
            margin-bottom: 80px !important;
          }

          .focus-grid-mobile {
            grid-template-columns: 1fr !important;
          }

          .contribution-day {
            width: 8px !important;
            height: 8px !important;
          }

          .focus-card {
            padding: 20px !important;
          }

          .project-item {
            padding: 16px !important;
          }

          .project-item > div {
            flex-direction: column !important;
            align-items: flex-start !important;
          }

          .project-badge-live,
          .project-badge-repo {
            margin-top: 8px !important;
          }

          p, h1, h2, h3 {
            max-width: 100% !important;
            overflow-wrap: break-word !important;
            word-wrap: break-word !important;
          }

          #contributionGraph {
            overflow-x: scroll !important;
            max-width: 100% !important;
          }

          .contribution-wrapper {
            padding: 16px !important;
          }
        }

        @media (max-width: 480px) {
          .contribution-day {
            width: 6px !important;
            height: 6px !important;
          }

          h1:not(.hero-h1) {
            font-size: 24px !important;
          }

          .hero-h1 {
            font-size: 36px !important;
          }
        }
      `}</style>

      {/* Header */}
      <header style={{ borderBottom: '1px solid #1a1a1a', position: 'sticky', top: 0, background: 'rgba(10, 10, 10, 0.8)', backdropFilter: 'blur(12px)', zIndex: 50 }}>
        <div style={{ maxWidth: '680px', margin: '0 auto', padding: '16px 24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <a href="#" style={{ fontSize: '13px', color: '#999', letterSpacing: '0.5px' }}>{'// Dean Dev'}<sup>10</sup></a>

            <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
              <nav className="desktop-nav" style={{ display: 'flex', gap: '24px' }}>
                <Link href="/about" className="nav-link">ABOUT</Link>
                <Link href="/services" className="nav-link">SERVICES</Link>
                <a href="#projects" className="nav-link">PROJECTS</a>
                <Link href="/research" className="nav-link">RESEARCH</Link>
                <a href="#content" className="nav-link">CONTENT</a>
                <Link href="/ventures" className="nav-link">VENTURES</Link>
              </nav>

              <a href="mailto:contact@deandev10.info" className="contact-pill">CONTACT</a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ maxWidth: '680px', margin: '0 auto', padding: '80px 24px' }}>

        {/* Hero */}
        <section className="hero-grid" style={{ marginBottom: '40px', position: 'relative', paddingTop: '24px' }}>
          <div className="hero-media" style={{ marginBottom: '40px' }}>
            <Image src="/zebu-day1-080.JPEG" alt="Dean Ball speaking on stage at a Superteam UK x Solana ecosystem event" width={680} height={400} priority sizes="(max-width: 768px) 100vw, 680px" className="hero-photo" style={{ objectFit: 'cover', width: '100%', height: 'auto' }} />
          </div>

          <div className="hero-copy">
            <p className="kicker" style={{ marginBottom: '20px' }}>PRODUCT ENGINEER / FOUNDER, DEV10 STUDIOS</p>
            <h1 className="hero-h1">
              Hey, I&apos;m <span style={{ color: '#ff6b35' }}>Dean</span>.
            </h1>
            <p style={{ fontSize: '18px', color: '#a3a3a3', lineHeight: 1.6, margin: '24px 0 32px', maxWidth: '480px' }}>
              No bullsh*t product engineer. AI-Native builder: web, mobile, smart contracts.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '36px' }}>
              <a href="mailto:contact@deandev10.info" className="btn-primary">Work with me</a>
              <a href="#projects" className="btn-ghost">See the work</a>
            </div>
            <div className="social-row mono">
              <a href="https://twitter.com/deandev10" target="_blank">X</a>
              <span>/</span>
              <a href="https://www.instagram.com/codewithdev10?igsh=MXJpbjZyNnJpdHdsNg%3D%3D&utm_source=qr" target="_blank">INSTAGRAM</a>
              <span>/</span>
              <a href="https://www.tiktok.com/@deandev10?_r=1&_t=ZN-95cRMQBAdDW" target="_blank">TIKTOK</a>
              <span>/</span>
              <a href="https://www.youtube.com/@deandev10" target="_blank">YOUTUBE</a>
              <span>/</span>
              <a href="https://github.com/DB0706" target="_blank">GITHUB</a>
            </div>
          </div>
        </section>

        {/* Stats strip */}
        <section className="band stat-strip" aria-label="Track record">
          <div className="stat-grid">
            <div>
              <p className="stat-num mono">40k+</p>
              <p className="stat-label">users across apps I&apos;ve built</p>
            </div>
            <div>
              <p className="stat-num mono">2M+</p>
              <p className="stat-label">games played on my platforms</p>
            </div>
            <div>
              <p className="stat-num mono">13</p>
              <p className="stat-label">products designed &amp; built</p>
            </div>
            <div>
              <p className="stat-num mono">8 wks</p>
              <p className="stat-label">fastest blank repo to launched V1</p>
            </div>
            {(isLoading || githubData) && (
              <div>
                <p className="stat-num mono">{isLoading ? '\u2026' : `${githubData?.totalContributions}+`}</p>
                <p className="stat-label">commits, last 12 months</p>
              </div>
            )}
          </div>
        </section>

        {/* Recent Activity */}
        {(isLoading || githubData) && (
        <section id="activity" style={{ marginBottom: '40px' }}>
          <p className="kicker">LIVE FROM GITHUB</p>
          <h2 className="h2-xl">Recent activity</h2>

          {/* GitHub Contribution Graph */}
          <div className="contribution-wrapper" style={{ background: '#0f0f0f', border: '1px solid #1a1a1a', borderRadius: '8px', padding: '24px', marginBottom: '24px' }}>
            <div id="contributionGraph" style={{ display: 'flex', gap: '3px', overflowX: 'auto' }}>
              {/* Graph will be generated by JS */}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'end', gap: '6px', marginTop: '16px' }}>
              <span style={{ fontSize: '11px', color: '#666' }}>Less</span>
              <div className="contribution-day" data-level="0"></div>
              <div className="contribution-day" data-level="1"></div>
              <div className="contribution-day" data-level="2"></div>
              <div className="contribution-day" data-level="3"></div>
              <div className="contribution-day" data-level="4"></div>
              <span style={{ fontSize: '11px', color: '#666' }}>More</span>
            </div>
            <p style={{ fontSize: '13px', color: '#666', marginTop: '16px' }}>
              {isLoading ? 'Loading...' : `${githubData?.totalContributions || 0} contributions in the past year`}
            </p>
          </div>

          {/* Activity Feed */}
          <div className="cols-2" style={{ display: 'grid', gap: '12px' }}>
            {isLoading ? (
              <div className="activity-item">
                <p style={{ fontSize: '14px', color: '#666' }}>Loading recent activity...</p>
              </div>
            ) : githubData && githubData.recentActivity.length > 0 && (
              githubData.recentActivity.map((activity, index) => (
                <div key={index} className="activity-item">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                    <span style={{ fontSize: '13px', color: '#e5e5e5', fontWeight: 500 }}>{activity.repo}</span>
                    <span style={{ fontSize: '12px', color: '#666' }}>{activity.daysAgo}</span>
                  </div>
                  <p style={{ fontSize: '14px', color: '#999' }}>{activity.message}</p>
                </div>
              ))
            )}
          </div>
        </section>
        )}

        {/* Contracting Pitch */}
        <section className="band band-raised" style={{ marginBottom: '40px' }}>
          <p className="kicker">01 / HOW I WORK</p>
          <h2 className="h2-xl">Working with me</h2>

          {/* Stage 1: the deal */}
          <div className="pitch-stage">
            <p style={{ fontSize: 'clamp(20px, 2.2vw, 26px)', fontWeight: 700, color: '#f0efec', margin: 0, letterSpacing: '-0.01em' }}>
              I sprint. Slowing me down is billable.
            </p>
            <p style={{ fontSize: '15px', color: '#999', lineHeight: 1.7, margin: '10px 0 0', maxWidth: '640px' }}>
              I&apos;m a product engineer, not just a dev. Whatever tool gets the job done, I&apos;ll use it. I don&apos;t limit myself to one stack.
            </p>
          </div>

          {/* Stage 2: engagement types */}
          <div className="pitch-stage">
            <p className="stage-label">TWO WAYS TO WORK WITH ME</p>
            <div className="cols-2" style={{ display: 'grid', gap: '16px' }}>
              <div className="pcard">
                <h3>One-off builds &amp; MVPs</h3>
                <p>Tell me the end goal. I&apos;ll ship clean, working code, fast. You don&apos;t need to manage me, check in on me, or explain the &quot;why&quot; three times.</p>
              </div>
              <div className="pcard">
                <h3>Long-term &amp; retainer</h3>
                <p>Tell me what your business looks like when it&apos;s successful. I&apos;ll make sure your product gets you there.</p>
              </div>
            </div>
          </div>

          {/* Stage 3: the brief */}
          <div className="pitch-stage">
            <p className="stage-label">WHAT YOU NEED TO GIVE ME</p>
            <div className="option-tiles">
              <div className="pcard option">
                <span className="opt mono">A</span>
                <p>A detailed list of every feature you want</p>
              </div>
              <div className="pcard option">
                <span className="opt mono">B</span>
                <p>Nothing</p>
              </div>
              <div className="pcard option">
                <span className="opt mono">C</span>
                <p>Something in between</p>
              </div>
            </div>
            <div className="pcard dark-card" style={{ marginTop: '16px' }}>
              <p style={{ fontStyle: 'italic', color: '#d9d6d1', fontSize: '16px', margin: 0 }}>&quot;Uber, but for dog walking.&quot;</p>
              <p style={{ fontSize: '14px', color: '#8f8b86', margin: '8px 0 0' }}>A real one-line brief that became a full product, taken to beta and sold. Just give me whatever info or ideas you have. I&apos;ll run with it.</p>
            </div>
          </div>

          {/* Stage 4: fit check */}
          <div className="pitch-stage" style={{ marginBottom: 0 }}>
            <p className="stage-label">FIT CHECK</p>
            <div className="cols-2" style={{ display: 'grid', gap: '16px' }}>
              <div className="pcard">
                <h3>I fit best with teams who</h3>
                <ul className="plist">
                  <li><span className="mark yes">&#10003;</span>Need an MVP to show proof of concept</li>
                  <li><span className="mark yes">&#10003;</span>Want expert clean up on an existing mess</li>
                  <li><span className="mark yes">&#10003;</span>Value speed and results over process and updates</li>
                </ul>
              </div>
              <div className="pcard">
                <h3>Not the right fit if you</h3>
                <ul className="plist">
                  <li><span className="mark no">&#10007;</span>Need to micromanage sprints</li>
                  <li><span className="mark no">&#10007;</span>Want me in every meeting that doesn&apos;t concern me</li>
                  <li><span className="mark no">&#10007;</span>Often have to wait for approval from other people on your side</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" style={{ marginBottom: '120px', marginTop: '80px' }}>
          <p className="kicker">02 / CAPABILITIES</p>
          <h2 className="h2-xl">Skills</h2>

          <div className="skills-grid" style={{ display: 'grid', gap: '16px' }}>
            {[
              {
                title: 'Full-Stack Product',
                proof: 'Shipped and scaled products solo from 0 to 40k+ users.',
                tags: ['TypeScript', 'Next.js', 'React', 'Node.js', 'PostgreSQL', 'Redis', 'Prisma / Drizzle', 'Stripe', 'WebSockets', 'Tailwind CSS'],
              },
              {
                title: 'Mobile',
                proof: 'iOS and Android apps from first commit to the App Store, Google Play and the Solana dApp Store.',
                tags: ['React Native', 'Expo', 'Swift', 'Kotlin', 'Push Notifications', 'Live Geolocation', 'In-App Payments', 'App Store / Play Store', 'Solana dApp Store'],
              },
              {
                title: 'Web3 & Smart Contracts',
                proof: 'Wallet infra, provably fair gaming, trading systems, and ZK cryptography in production.',
                tags: ['Solana', 'Anchor', 'Rust', 'EVM', 'Solidity', 'Wallet Integration', 'ZK-SNARKs', 'MEV / Trading Bots', 'Provably Fair Systems'],
              },
              {
                title: 'Systems & Infrastructure',
                proof: 'Led a team building a custom Android OS, kernel to launcher. Run all my own infra.',
                tags: ['AOSP', 'C / C++', 'Linux', 'AWS / GCP', 'Docker', 'CI/CD', 'Monitoring (Grafana / Sentry)'],
              },
              {
                title: 'Games & Engines',
                proof: 'Built a custom AI game engine powering 1.7M+ games played.',
                tags: ['Custom Engines', 'Unity', 'Godot', 'C#', 'Multiplayer Networking', 'Procedural Generation'],
              },
              {
                title: 'AI Engineering',
                proof: 'AI pipelines, agents and a standalone self-hosted model in production products, not just autocomplete.',
                tags: ['Claude API', 'OpenAI API', 'Self-Hosted LLMs', 'Python / FastAPI', 'Agent Workflows', 'MCP', 'RAG', 'Tool Use', 'Generation Pipelines'],
              },
            ].map((group) => (
              <div key={group.title} style={{ background: '#0f0f0f', border: '1px solid #1a1a1a', borderRadius: '8px', padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '6px', flexWrap: 'wrap' }}>
                  <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#e5e5e5', margin: 0 }}>{group.title}</h3>
                </div>
                <p style={{ fontSize: '13px', color: '#ff6b35', marginBottom: '14px', marginTop: 0 }}>{group.proof}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {group.tags.map((skill) => (
                    <span key={skill} className="tool-tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Current Focus */}
        <section id="focus" className="band band-raised" style={{ marginBottom: '120px' }}>
          <p className="kicker">03 / NOW</p>
          <h2 className="h2-xl">Current focus</h2>

          <div className="cols-2 focus-groups">
          <div>
          <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: '#ff6b35', marginBottom: '12px' }}>CLIENT WORK</p>
          <div style={{ display: 'grid', gap: '12px', marginBottom: '32px' }}>
            <Link href="/projects/network-and-chill" className="focus-card" style={{ textDecoration: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span className="status-building" style={{ fontSize: '10px', textTransform: 'uppercase', padding: '4px 8px', borderRadius: '4px', fontWeight: 600, letterSpacing: '0.5px' }}>BUILDING</span>
                <span style={{ color: '#333' }}>·</span>
                <span style={{ fontSize: '11px', color: '#666' }}>Mobile · AI · Infrastructure · Client Work</span>
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>Network &amp; Chill</h3>
              <p style={{ fontSize: '14px', color: '#999', lineHeight: 1.6 }}>Lead engineer for N&amp;C Club: rebuilt iOS and Android apps (v2.0.0), a standalone self-hosted AI model, and the backend infrastructure behind it all.</p>
            </Link>
          </div>
          </div>

          <div>
          <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: '#ff6b35', marginBottom: '12px' }}>R&amp;D</p>
          <div style={{ display: 'grid', gap: '12px' }}>
            <Link href="/projects/nocturne" className="focus-card" style={{ textDecoration: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span className="status-building" style={{ fontSize: '10px', textTransform: 'uppercase', padding: '4px 8px', borderRadius: '4px', fontWeight: 600, letterSpacing: '0.5px' }}>R&amp;D</span>
                <span style={{ color: '#333' }}>·</span>
                <span style={{ fontSize: '11px', color: '#666' }}>Privacy · Protocol R&amp;D · Solana</span>
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>Nocturne</h3>
              <p style={{ fontSize: '14px', color: '#999', lineHeight: 1.6 }}>Protocol-level privacy infrastructure R&amp;D on Solana: private account retrieval, client-side ZK proofs of funds, and account-state verification anyone can check, with no trusted intermediaries.</p>
            </Link>
          </div>
          </div>
          </div>
        </section>

        {/* Content / Building in Public */}
        <section id="content" style={{ marginBottom: '120px' }}>
          <p className="kicker">04 / TEACHING</p>
          <h2 className="h2-xl">Learn with Dev<sup style={{ fontSize: '0.45em' }}>10</sup></h2>
          <p style={{ fontSize: '15px', color: '#999', lineHeight: 1.7, marginBottom: '24px', maxWidth: '560px' }}>
            Educational content drawn from my own products: what I built, what worked, and what didn&apos;t. Teaching junior and new devs what correct infrastructure looks like and how to implement it. Client projects stay off camera.
          </p>

          <div className="focus-grid-mobile" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
            <a href="https://www.youtube.com/@deandev10" target="_blank" className="focus-card" style={{ textDecoration: 'none' }}>
              <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: '#ff6b35', marginBottom: '8px', fontWeight: 600 }}>YOUTUBE</p>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>@deandev10</h3>
              <p style={{ fontSize: '13px', color: '#999', lineHeight: 1.6 }}>The first-time founder series: long-form breakdowns of real builds, what worked, what didn&apos;t, and why.</p>
            </a>

            <a href="https://www.tiktok.com/@deandev10?_r=1&_t=ZN-95cRMQBAdDW" target="_blank" className="focus-card" style={{ textDecoration: 'none' }}>
              <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: '#ff6b35', marginBottom: '8px', fontWeight: 600 }}>TIKTOK</p>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>@deandev10</h3>
              <p style={{ fontSize: '13px', color: '#999', lineHeight: 1.6 }}>Short-form lessons from taking a product 0 to 40k users, made for junior and new devs.</p>
            </a>

            <a href="https://www.instagram.com/codewithdev10?igsh=MXJpbjZyNnJpdHdsNg%3D%3D&utm_source=qr" target="_blank" className="focus-card" style={{ textDecoration: 'none' }}>
              <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: '#ff6b35', marginBottom: '8px', fontWeight: 600 }}>INSTAGRAM</p>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>@codewithdev10</h3>
              <p style={{ fontSize: '13px', color: '#999', lineHeight: 1.6 }}>Real systems built from scratch: OS, apps, and infrastructure, showing what correct architecture looks like.</p>
            </a>
          </div>
        </section>

        {/* CTA */}
        <section className="band cta-gradient" style={{ paddingTop: '52px', paddingBottom: '52px', marginBottom: '120px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
            <div>
              <h2 style={{ fontSize: 'clamp(26px, 3vw, 38px)', fontWeight: 800, letterSpacing: '-0.02em', color: '#140b05', margin: 0 }}>Got something to build?</h2>
              <p style={{ fontSize: '15px', color: 'rgba(20, 11, 5, 0.75)', margin: '6px 0 0' }}>A spec, a rough idea, or just the goal. Send it over and I&apos;ll run with it.</p>
            </div>
            <a href="mailto:contact@deandev10.info" style={{ background: '#0a0a0a', color: '#ffffff', padding: '14px 28px', borderRadius: '8px', fontSize: '15px', fontWeight: 600, textDecoration: 'none', whiteSpace: 'nowrap' }}>contact@deandev10.info</a>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" style={{ marginBottom: '120px' }}>
          <p className="kicker">05 / SHIPPED</p>
          <h2 className="h2-xl">Projects</h2>

          {/* Active Projects */}
          <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: '#666', marginBottom: '12px', marginTop: '32px' }}>ACTIVE</p>
          <div className="cols-2" style={{ display: 'grid', gap: '12px', marginBottom: '32px' }}>
            <Link href="/projects/slops" className="project-item" style={{ textDecoration: 'none', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>SLOPS</h3>
                  <p style={{ fontSize: '14px', color: '#999', lineHeight: 1.6 }}>Provably fair casino app, live on the Solana dApp Store and at play.slops.world. Built solo end to end: game mechanics, fairness proofs, wallet integration, and go-to-market.</p>
                </div>
                <span className="project-badge-live" style={{ textDecoration: 'none' }}>LIVE</span>
              </div>
            </Link>

            <Link href="/projects/how-we-met" className="project-item" style={{ textDecoration: 'none', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>How We Met</h3>
                  <p style={{ fontSize: '14px', color: '#999', lineHeight: 1.6 }}>AI-written, personalised storybooks about how a couple met. Answer a few questions, add photos, and get a designed book to read online, download, or gift. Live at foreverinpages.com.</p>
                </div>
                <span className="project-badge-live" style={{ textDecoration: 'none' }}>LIVE</span>
              </div>
            </Link>

            <Link href="/projects/split-room" className="project-item" style={{ textDecoration: 'none', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>Split Room</h3>
                  <p style={{ fontSize: '14px', color: '#999', lineHeight: 1.6 }}>Two screens. One way out. Cooperative two-player escape rooms for people in different places, talking over a call. Cross-play across web, iOS and Android.</p>
                </div>
                <span className="project-badge-live" style={{ textDecoration: 'none' }}>LIVE</span>
              </div>
            </Link>

            <Link href="/projects/litmus" className="project-item" style={{ textDecoration: 'none', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>Litmus</h3>
                  <p style={{ fontSize: '14px', color: '#999', lineHeight: 1.6 }}>AI pre-audit tool covering smart contracts, databases, and payment flows. One clear verdict before you ship: Ready, Testnet only, or Not ready.</p>
                </div>
                <span className="project-badge-live" style={{ textDecoration: 'none' }}>ACTIVE</span>
              </div>
            </Link>

            <Link href="/projects/tg-line-bots" className="project-item" style={{ textDecoration: 'none', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>TG/Line Automation Bots</h3>
                  <p style={{ fontSize: '14px', color: '#999', lineHeight: 1.6 }}>TG/Line bots automating business operations for web2 clients. Payment processing, customer support, and custom workflows.</p>
                </div>
                <span className="project-badge-live" style={{ textDecoration: 'none' }}>ACTIVE</span>
              </div>
            </Link>
          </div>

          {/* Past */}
          <p style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: '#666', marginBottom: '12px' }}>PAST</p>
          <div className="cols-2" style={{ display: 'grid', gap: '12px' }}>
            <Link href="/projects/influence-asap" className="project-item" style={{ textDecoration: 'none', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>Influence ASAP</h3>
                  <p style={{ fontSize: '14px', color: '#999', lineHeight: 1.6 }}>KOL-brand matchmaking platform, built end to end as a web2 contract. Complete and handed over; now in the client&apos;s pilot testing.</p>
                </div>
                <span className="project-badge-repo" style={{ textDecoration: 'none' }}>DELIVERED</span>
              </div>
            </Link>

            <Link href="/projects/myro-walk" className="project-item" style={{ textDecoration: 'none', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>MYRO Dog Walking App</h3>
                  <p style={{ fontSize: '14px', color: '#999', lineHeight: 1.6 }}>Uber for dog walking, built for the MYRO meme coin community. Taken from a one-line brief to beta, then sold.</p>
                </div>
                <span className="project-badge-repo" style={{ textDecoration: 'none' }}>SOLD</span>
              </div>
            </Link>

            <Link href="/projects/scrolly" className="project-item" style={{ textDecoration: 'none', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>Scrolly</h3>
                  <p style={{ fontSize: '14px', color: '#999', lineHeight: 1.6 }}>Game publishing platform scaled from 0 to 40k+ users and 1.7M+ games played as a solo dev. Sunset in 2026.</p>
                </div>
                <span className="project-badge-repo" style={{ textDecoration: 'none' }}>SUNSET</span>
              </div>
            </Link>

            <Link href="/projects/trader-native-os" className="project-item" style={{ textDecoration: 'none', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>Trader-Native Mobile OS</h3>
                  <p style={{ fontSize: '14px', color: '#999', lineHeight: 1.6 }}>Led the development team building a custom Android OS for Web3 traders on native hardware (PumpOne). Engagement wrapped in 2026 to focus on shipping my own products.</p>
                </div>
                <span className="project-badge-repo" style={{ textDecoration: 'none' }}>PAST</span>
              </div>
            </Link>

            <Link href="/projects/ai-game-engine" className="project-item" style={{ textDecoration: 'none', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>AI Game Engine</h3>
                  <p style={{ fontSize: '14px', color: '#999', lineHeight: 1.6 }}>Custom AI game engine enabling rapid game creation, deployment, and publishing infrastructure with 3rd party client integrations. Sunset alongside Scrolly in 2026.</p>
                </div>
                <span className="project-badge-repo" style={{ textDecoration: 'none' }}>SUNSET</span>
              </div>
            </Link>

            <Link href="/projects/avax-ecosystem" className="project-item" style={{ textDecoration: 'none', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#e5e5e5', marginBottom: '8px' }}>Avax Ecosystem Infrastructure</h3>
                  <p style={{ fontSize: '14px', color: '#999', lineHeight: 1.6 }}>Full-stack ecosystem accelerator for Avalanche. Builder scores, funding pipelines, chain support coordination, and bilateral accountability metrics.</p>
                </div>
                <span className="project-badge-repo" style={{ textDecoration: 'none' }}>ARCHIVED</span>
              </div>
            </Link>
          </div>

          <div style={{ display: 'flex', gap: '24px', marginTop: '24px', flexWrap: 'wrap' }}>
            <Link href="/projects" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#999', textDecoration: 'none', transition: 'color 0.2s' }}>
              All projects &amp; case studies
              <span>→</span>
            </Link>
            <a href="https://github.com/DB0706" target="_blank" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#999', textDecoration: 'none', transition: 'color 0.2s' }}>
              View GitHub
              <span>→</span>
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid #1a1a1a', padding: '56px 0 32px' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto', padding: '0 24px' }}>
          <div className="footer-grid">
            <div>
              <p style={{ fontSize: '14px', color: '#e5e5e5', fontWeight: 600, margin: '0 0 8px' }}>{'// Dean Dev'}<sup>10</sup></p>
              <p style={{ fontSize: '13px', color: '#777', margin: 0, maxWidth: '300px', lineHeight: 1.6 }}>Product engineer and founder of Dev10 Studios. I build, ship and teach.</p>
            </div>
            <div style={{ display: 'grid', gap: '8px', alignContent: 'start' }}>
              <Link href="/about">About</Link>
              <Link href="/services">Services</Link>
              <Link href="/projects">Projects</Link>
              <Link href="/research">Research</Link>
              <Link href="/ventures">Ventures</Link>
            </div>
            <div style={{ display: 'grid', gap: '8px', alignContent: 'start' }}>
              <a href="https://github.com/DB0706" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://twitter.com/deandev10" target="_blank" rel="noopener noreferrer">X</a>
              <a href="https://www.youtube.com/@deandev10" target="_blank" rel="noopener noreferrer">YouTube</a>
              <a href="mailto:contact@deandev10.info">contact@deandev10.info</a>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '40px', paddingTop: '20px', borderTop: '1px solid #141414', flexWrap: 'wrap', gap: '12px' }}>
            <p style={{ fontSize: '12px', color: '#555', margin: 0 }}>&copy; 2026 Dean Ball &middot; Dev10 Studios</p>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ fontSize: '12px', color: '#999', background: 'none', border: 'none', cursor: 'pointer', transition: 'color 0.2s' }}>
              Back to top &uarr;
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
