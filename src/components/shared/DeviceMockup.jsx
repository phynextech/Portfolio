// src/components/shared/DeviceMockup.jsx
import { useState } from 'react';
import {
  Lock,
  Mic,
  Image,
  Play,
  Pause,
  Wifi,
  ShoppingCart,
  Terminal,
  SlidersHorizontal,
} from 'lucide-react';
import styles from './DeviceMockup.module.css';

export default function DeviceMockup({ type, meta, projectName }) {
  const [activeLine, setActiveLine] = useState(1);
  const [playing, setPlaying] = useState(true);

  if (type === 'mobile-player') {
    const lyrics = [
      { time: '00:42', text: 'Tap any lyric line to seek' },
      { time: '01:12', text: 'Synced verse playback engine' },
      { time: '01:38', text: 'Published on Google Play (Phynex)' },
    ];

    return (
      <div className={styles.frameWrap} aria-label={`${projectName} interactive audio player mockup`}>
        <div className={styles.phoneBezel}>
          <div className={styles.phoneNotch} />
          <div className={styles.phoneTopBar}>
            <span className={styles.mockBadge}>{meta?.badge || 'Android App'}</span>
            <button
              type="button"
              className={styles.miniPlayBtn}
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause mockup preview' : 'Play mockup preview'}
            >
              {playing ? <Pause size={12} /> : <Play size={12} />}
            </button>
          </div>
          <div className={styles.mockTitle}>{meta?.title || projectName}</div>
          <div className={styles.lyricList}>
            {lyrics.map((line, index) => (
              <button
                key={line.time}
                type="button"
                onClick={() => setActiveLine(index)}
                className={`${styles.lyricRow} ${activeLine === index ? styles.lyricActive : ''}`}
              >
                <span className={styles.lyricTime}>{line.time}</span>
                <span className={styles.lyricText}>{line.text}</span>
              </button>
            ))}
          </div>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: activeLine === 0 ? '28%' : activeLine === 1 ? '56%' : '82%' }}
            />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'desktop-mobile') {
    return (
      <div className={styles.frameWrap} aria-label={`${projectName} cross-device sync mockup`}>
        <div className={styles.browserWindow}>
          <div className={styles.browserBar}>
            <div className={styles.trafficLights}>
              <span /><span /><span />
            </div>
            <span className={styles.urlBar}>{meta?.url || 'nextlink.phynex.in'}</span>
            <Wifi size={13} className={styles.barIcon} />
          </div>
          <div className={styles.splitPreview}>
            <div className={styles.desktopPane}>
              <span className={styles.mockBadge}>{meta?.badge}</span>
              <p className={styles.mockTitle}>{meta?.title}</p>
              <ul className={styles.mockLines}>
                {(meta?.lines || []).map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
            <div className={styles.dockedPhone}>
              <div className={styles.dockedPill} />
              <span className={styles.syncDot} />
              <span className={styles.dockedLabel}>Android Connected</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'ai-chat') {
    return (
      <div className={styles.frameWrap} aria-label={`${projectName} privacy-first AI mockup`}>
        <div className={styles.browserWindow}>
          <div className={styles.browserBar}>
            <div className={styles.trafficLights}>
              <span /><span /><span />
            </div>
            <span className={styles.urlBar}>{meta?.url || 'moonai.phynex.in'}</span>
            <Lock size={13} className={styles.barIcon} />
          </div>
          <div className={styles.aiBody}>
            <div className={styles.aiHeader}>
              <span className={styles.mockBadge}>{meta?.badge}</span>
              <div className={styles.aiIcons}>
                <Mic size={14} aria-hidden="true" />
                <Image size={14} aria-hidden="true" />
              </div>
            </div>
            <p className={styles.mockTitle}>{meta?.title}</p>
            <div className={styles.chatBubbleUser}>Summarize architecture notes from this image</div>
            <div className={styles.chatBubbleAi}>
              Zero-retention mode active. Input processed without model training.
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'studio') {
    const bars = [35, 68, 48, 86, 60, 92, 52, 74, 42, 80, 56, 66];
    return (
      <div className={styles.frameWrap} aria-label={`${projectName} media and LRC studio mockup`}>
        <div className={styles.browserWindow}>
          <div className={styles.browserBar}>
            <div className={styles.trafficLights}>
              <span /><span /><span />
            </div>
            <span className={styles.urlBar}>{meta?.url || 'studio.phynex.in'}</span>
            <SlidersHorizontal size={13} className={styles.barIcon} />
          </div>
          <div className={styles.commerceBody}>
            <span className={styles.mockBadge}>{meta?.badge}</span>
            <p className={styles.mockTitle}>{meta?.title}</p>
            <div className={styles.waveformRow} aria-hidden="true">
              {bars.map((height, idx) => (
                <span key={idx} className={styles.waveBar} style={{ height: `${height}%` }} />
              ))}
            </div>
            <div className={styles.lrcPreview}>
              <code>[00:14.20]</code>
              <span>Synced lyric timestamp ready (.lrc)</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'commerce') {
    const filters = meta?.filters || ['All', 'Featured', 'Packs'];
    const tiles = meta?.tiles || ['Filter Ready', 'Cart Synced'];

    return (
      <div className={styles.frameWrap} aria-label={`${projectName} web storefront mockup`}>
        <div className={styles.browserWindow}>
          <div className={styles.browserBar}>
            <div className={styles.trafficLights}>
              <span /><span /><span />
            </div>
            <span className={styles.urlBar}>{meta?.url || 'phynex.in'}</span>
            <ShoppingCart size={13} className={styles.barIcon} />
          </div>
          <div className={styles.commerceBody}>
            <span className={styles.mockBadge}>{meta?.badge}</span>
            <p className={styles.mockTitle}>{meta?.title}</p>
            <div className={styles.filterPills}>
              {filters.map((item, idx) => (
                <span key={item} className={idx === 0 ? styles.filterActive : undefined}>
                  {item}
                </span>
              ))}
            </div>
            <div className={styles.miniGrid}>
              {tiles.map((tile) => (
                <div key={tile} className={styles.miniTile}>
                  <span className={styles.tileDot} />
                  <span>{tile}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.frameWrap} aria-label={`${projectName} web application mockup`}>
      <div className={styles.browserWindow}>
        <div className={styles.browserBar}>
          <div className={styles.trafficLights}>
            <span /><span /><span />
          </div>
          <span className={styles.urlBar}>{meta?.url || 'prepnplay.app'}</span>
          <Terminal size={13} className={styles.barIcon} />
        </div>
        <div className={styles.commerceBody}>
          <span className={styles.mockBadge}>{meta?.badge}</span>
          <p className={styles.mockTitle}>{meta?.title}</p>
          <ul className={styles.mockLines}>
            {(meta?.lines || []).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
