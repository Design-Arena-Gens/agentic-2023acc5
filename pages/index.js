import { useState } from 'react'
import Head from 'next/head'

export default function Home() {
  const [checklist, setChecklist] = useState({
    technicalAnalysis: false,
    priceAction: false,
    riskManagement: false,
    stopLoss: false,
    takeProfit: false,
    psychologyCheck: false
  })

  const [activeTab, setActiveTab] = useState('btc')

  const toggleCheck = (key) => {
    setChecklist(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const resetChecklist = () => {
    setChecklist({
      technicalAnalysis: false,
      priceAction: false,
      riskManagement: false,
      stopLoss: false,
      takeProfit: false,
      psychologyCheck: false
    })
  }

  const allChecked = Object.values(checklist).every(v => v)

  return (
    <>
      <Head>
        <title>BTC/USD & XAU/USD Trading Guide</title>
        <meta name="description" content="Master Bitcoin and Gold trading with essential technical analysis and risk management strategies" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="container">
        <header className="header">
          <h1>⚡ BTC/USD & XAU/USD Trading Guide</h1>
          <p className="subtitle">Master Technical Analysis, Risk Management & Trading Psychology</p>
        </header>

        <div className="tabs">
          <button
            className={`tab ${activeTab === 'btc' ? 'active' : ''}`}
            onClick={() => setActiveTab('btc')}
          >
            ₿ Bitcoin (BTC/USD)
          </button>
          <button
            className={`tab ${activeTab === 'gold' ? 'active' : ''}`}
            onClick={() => setActiveTab('gold')}
          >
            🪙 Gold (XAU/USD)
          </button>
          <button
            className={`tab ${activeTab === 'guide' ? 'active' : ''}`}
            onClick={() => setActiveTab('guide')}
          >
            📚 Complete Guide
          </button>
          <button
            className={`tab ${activeTab === 'checklist' ? 'active' : ''}`}
            onClick={() => setActiveTab('checklist')}
          >
            ✓ Pre-Trade Checklist
          </button>
        </div>

        <main className="content">
          {activeTab === 'btc' && (
            <div className="asset-card">
              <h2>₿ Bitcoin (BTC/USD) Trading</h2>
              <div className="asset-stats">
                <div className="stat">
                  <span className="label">Volatility</span>
                  <span className="value high">Extremely High</span>
                  <span className="detail">Can move 5-10% in hours</span>
                </div>
                <div className="stat">
                  <span className="label">Market Hours</span>
                  <span className="value">24/7</span>
                  <span className="detail">Continuous trading</span>
                </div>
                <div className="stat">
                  <span className="label">Liquidity</span>
                  <span className="value">Very High</span>
                  <span className="detail">Prone to gaps</span>
                </div>
              </div>

              <h3>Main Market Drivers</h3>
              <ul className="drivers">
                <li><strong>Tech Adoption:</strong> Institutional and retail adoption rates</li>
                <li><strong>ETF Flows:</strong> Spot Bitcoin ETF inflows/outflows</li>
                <li><strong>Halving Cycles:</strong> Supply reduction events (~every 4 years)</li>
                <li><strong>Regulatory News:</strong> Government policies and regulations</li>
                <li><strong>Market Sentiment:</strong> Risk-on/risk-off dynamics</li>
              </ul>

              <h3>Best Practices for BTC Trading</h3>
              <div className="tips">
                <div className="tip">
                  <strong>Wide Stop Losses:</strong> Due to high volatility, place SL at least 3-5% away
                </div>
                <div className="tip">
                  <strong>Lower Position Size:</strong> Risk no more than 0.5-1% per trade
                </div>
                <div className="tip">
                  <strong>Watch Funding Rates:</strong> Extreme funding can signal reversals
                </div>
                <div className="tip">
                  <strong>Key Levels:</strong> Psychological levels (20k, 30k, 50k, 100k) matter
                </div>
              </div>
            </div>
          )}

          {activeTab === 'gold' && (
            <div className="asset-card">
              <h2>🪙 Gold (XAU/USD) Trading</h2>
              <div className="asset-stats">
                <div className="stat">
                  <span className="label">Volatility</span>
                  <span className="value moderate">Moderate</span>
                  <span className="detail">Steadier moves, news-driven spikes</span>
                </div>
                <div className="stat">
                  <span className="label">Best Sessions</span>
                  <span className="value">London/NY</span>
                  <span className="detail">8AM - 5PM EST</span>
                </div>
                <div className="stat">
                  <span className="label">Liquidity</span>
                  <span className="value">Highly Liquid</span>
                  <span className="detail">Tight spreads</span>
                </div>
              </div>

              <h3>Main Market Drivers</h3>
              <ul className="drivers">
                <li><strong>Interest Rates:</strong> Inversely correlated with USD rates (Fed policy)</li>
                <li><strong>Inflation:</strong> Gold as inflation hedge - rises with CPI concerns</li>
                <li><strong>Geopolitical Tension:</strong> Safe-haven demand during crises</li>
                <li><strong>Dollar Strength:</strong> Negative correlation with DXY (Dollar Index)</li>
                <li><strong>Central Bank Buying:</strong> Large institutional purchases</li>
              </ul>

              <h3>Best Practices for Gold Trading</h3>
              <div className="tips">
                <div className="tip">
                  <strong>Trade Key Sessions:</strong> Highest volume during London and NY overlap
                </div>
                <div className="tip">
                  <strong>Watch Fed Announcements:</strong> FOMC meetings = major volatility
                </div>
                <div className="tip">
                  <strong>Tighter Stop Losses:</strong> Can use 0.5-1% SL due to lower volatility
                </div>
                <div className="tip">
                  <strong>Trend Following Works:</strong> Gold trends more reliably than crypto
                </div>
              </div>
            </div>
          )}

          {activeTab === 'guide' && (
            <div className="guide">
              <section className="pillar">
                <h2>1. Technical Analysis <span className="subtitle-small">(The "What")</span></h2>
                <p>Technical analysis helps you read the "footprints" of other traders.</p>

                <div className="concept">
                  <h3>Support & Resistance</h3>
                  <p>Identify where price historically bounces (support) or gets rejected (resistance). These are your "battlegrounds."</p>
                </div>

                <div className="concept">
                  <h3>Trend Identification</h3>
                  <p>Use tools like Moving Averages (e.g., 50-period and 200-period) to determine if the market is <strong>Bullish</strong> (up), <strong>Bearish</strong> (down), or <strong>Ranging</strong> (sideways).</p>
                </div>

                <div className="concept">
                  <h3>Volume Analysis</h3>
                  <p>Confirm price moves. A breakout with high volume is more "real" than one with low volume.</p>
                </div>

                <div className="concept">
                  <h3>Chart Patterns</h3>
                  <p>Learn "Head and Shoulders," "Double Bottoms," and "Flags" to anticipate potential reversals or continuations.</p>
                </div>
              </section>

              <section className="pillar">
                <h2>2. Price Action <span className="subtitle-small">(The "Why")</span></h2>
                <p>Price action is the study of raw price movement without too many lagging indicators.</p>

                <div className="concept">
                  <h3>Candlestick Patterns</h3>
                  <p>Learn to spot <strong>Pin Bars</strong> (rejections), <strong>Engulfing Candles</strong> (momentum shifts), and <strong>Doji</strong> (indecision).</p>
                </div>

                <div className="concept">
                  <h3>Market Structure</h3>
                  <p>Focus on "Higher Highs/Higher Lows" for uptrends and "Lower Highs/Lower Lows" for downtrends.</p>
                </div>

                <div className="concept">
                  <h3>Confluence</h3>
                  <p>The most powerful trades happen when multiple signals line up (e.g., a Pin Bar rejection happening exactly at a major Resistance level).</p>
                </div>
              </section>

              <section className="pillar">
                <h2>3. Risk Management <span className="subtitle-small">(The "How Much")</span></h2>
                <p>This is the only part of trading you can truly control.</p>

                <div className="concept">
                  <h3>The 1% Rule</h3>
                  <p>Never risk more than 1% of your total account balance on a single trade.</p>
                </div>

                <div className="concept">
                  <h3>Position Sizing</h3>
                  <p>Calculate how many units of Gold or BTC to buy based on the distance to your Stop Loss, not just how much money you want to make.</p>
                </div>

                <div className="concept">
                  <h3>Risk-to-Reward (R:R)</h3>
                  <p>Aim for at least a 1:2 ratio. This means if you risk $10, you aim to make at least $20.</p>
                </div>
              </section>

              <section className="pillar">
                <h2>4. Strategic Execution <span className="subtitle-small">(SL & TP)</span></h2>
                <p>Don't enter a trade unless you already know where you are getting out.</p>

                <div className="concept">
                  <h3>Stop Loss (SL)</h3>
                  <p>Place this at a level where your "trade idea" is proven wrong (e.g., just below a recent swing low). Never move your SL further away to give a losing trade "room to breathe."</p>
                </div>

                <div className="concept">
                  <h3>Take Profit (TP)</h3>
                  <p>Place this just before the next major level of resistance or support. It's better to take a guaranteed profit slightly early than to watch it reverse at the exact line.</p>
                </div>

                <div className="concept">
                  <h3>Scenario Writing</h3>
                  <p>Before clicking "Buy," write down: <em>"If price hits X, I enter. If it hits Y, I'm wrong and I close at a loss. If it hits Z, I take my profit."</em></p>
                </div>
              </section>

              <section className="pillar">
                <h2>5. Trading Psychology <span className="subtitle-small">(The "Mental")</span></h2>
                <p>The hardest part of trading is managing yourself.</p>

                <div className="concept">
                  <h3>FOMO (Fear of Missing Out)</h3>
                  <p>If you missed the entry, let it go. The market will always be there tomorrow.</p>
                </div>

                <div className="concept">
                  <h3>Revenge Trading</h3>
                  <p>After a loss, the urge to "win it back" immediately is high. This is when most blow their accounts. Take a break instead.</p>
                </div>

                <div className="concept">
                  <h3>Patience</h3>
                  <p>Successful trading is 90% waiting and 10% executing.</p>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'checklist' && (
            <div className="checklist-container">
              <h2>Pre-Trade Checklist</h2>
              <p className="checklist-intro">Complete all items before entering any position</p>

              <div className="checklist">
                <div
                  className={`checklist-item ${checklist.technicalAnalysis ? 'checked' : ''}`}
                  onClick={() => toggleCheck('technicalAnalysis')}
                >
                  <div className="checkbox">
                    {checklist.technicalAnalysis && '✓'}
                  </div>
                  <div className="checklist-content">
                    <h3>Technical Analysis Complete</h3>
                    <ul>
                      <li>Identified key support & resistance levels</li>
                      <li>Confirmed trend direction (bullish/bearish/ranging)</li>
                      <li>Checked volume for confirmation</li>
                      <li>Spotted relevant chart patterns</li>
                    </ul>
                  </div>
                </div>

                <div
                  className={`checklist-item ${checklist.priceAction ? 'checked' : ''}`}
                  onClick={() => toggleCheck('priceAction')}
                >
                  <div className="checkbox">
                    {checklist.priceAction && '✓'}
                  </div>
                  <div className="checklist-content">
                    <h3>Price Action Analysis</h3>
                    <ul>
                      <li>Identified valid candlestick patterns</li>
                      <li>Confirmed market structure (HH/HL or LH/LL)</li>
                      <li>Found confluence (multiple signals aligning)</li>
                    </ul>
                  </div>
                </div>

                <div
                  className={`checklist-item ${checklist.riskManagement ? 'checked' : ''}`}
                  onClick={() => toggleCheck('riskManagement')}
                >
                  <div className="checkbox">
                    {checklist.riskManagement && '✓'}
                  </div>
                  <div className="checklist-content">
                    <h3>Risk Management Calculated</h3>
                    <ul>
                      <li>Risk is ≤1% of total account balance</li>
                      <li>Position size calculated based on SL distance</li>
                      <li>Risk-to-Reward ratio is at least 1:2</li>
                    </ul>
                  </div>
                </div>

                <div
                  className={`checklist-item ${checklist.stopLoss ? 'checked' : ''}`}
                  onClick={() => toggleCheck('stopLoss')}
                >
                  <div className="checkbox">
                    {checklist.stopLoss && '✓'}
                  </div>
                  <div className="checklist-content">
                    <h3>Stop Loss Placed</h3>
                    <ul>
                      <li>SL placed at logical invalidation point</li>
                      <li>Not placed at arbitrary round number</li>
                      <li>Committed to NOT moving SL further away</li>
                    </ul>
                  </div>
                </div>

                <div
                  className={`checklist-item ${checklist.takeProfit ? 'checked' : ''}`}
                  onClick={() => toggleCheck('takeProfit')}
                >
                  <div className="checkbox">
                    {checklist.takeProfit && '✓'}
                  </div>
                  <div className="checklist-content">
                    <h3>Take Profit Planned</h3>
                    <ul>
                      <li>TP placed before next major S/R level</li>
                      <li>Exit strategy is clear and documented</li>
                      <li>Meets minimum R:R requirement</li>
                    </ul>
                  </div>
                </div>

                <div
                  className={`checklist-item ${checklist.psychologyCheck ? 'checked' : ''}`}
                  onClick={() => toggleCheck('psychologyCheck')}
                >
                  <div className="checkbox">
                    {checklist.psychologyCheck && '✓'}
                  </div>
                  <div className="checklist-content">
                    <h3>Psychology Check</h3>
                    <ul>
                      <li>Not trading out of FOMO or revenge</li>
                      <li>Emotionally prepared to accept loss if SL hits</li>
                      <li>Trading plan is written down</li>
                      <li>Clear-headed and patient</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="checklist-actions">
                {allChecked && (
                  <div className="success-message">
                    ✓ All checks complete! You're ready to trade.
                  </div>
                )}
                <button className="reset-button" onClick={resetChecklist}>
                  Reset Checklist
                </button>
              </div>

              <div className="scenario-template">
                <h3>Scenario Writing Template</h3>
                <div className="template-box">
                  <p><strong>Entry:</strong> If price hits _____, I enter a _____ position.</p>
                  <p><strong>Stop Loss:</strong> If price hits _____, my idea is wrong and I exit at a loss of _____.</p>
                  <p><strong>Take Profit:</strong> If price hits _____, I take my profit of _____.</p>
                  <p><strong>Risk:Reward:</strong> _____:_____</p>
                </div>
              </div>
            </div>
          )}
        </main>

        <footer className="footer">
          <div className="comparison-table">
            <h3>Quick Comparison</h3>
            <table>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>BTC/USD (Bitcoin)</th>
                  <th>XAU/USD (Gold)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Volatility</strong></td>
                  <td>Extremely High; can move 5-10% in hours</td>
                  <td>Moderate; moves are steadier but can spike on news</td>
                </tr>
                <tr>
                  <td><strong>Main Drivers</strong></td>
                  <td>Tech adoption, ETF flows, Halving cycles</td>
                  <td>Interest rates (Fed), Inflation, Geopolitical tension</td>
                </tr>
                <tr>
                  <td><strong>Liquidity</strong></td>
                  <td>24/7 market; very liquid but prone to "gaps"</td>
                  <td>Highly liquid; best traded during London/NY sessions</td>
                </tr>
              </tbody>
            </table>
          </div>
        </footer>
      </div>
    </>
  )
}
