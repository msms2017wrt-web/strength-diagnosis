import { useState } from 'react'

const G = '#C9A84C'
const GL = '#E8D5A3'
const GP = '#F5EDD6'
const BG = '#FDFAF4'
const OW = '#F7F2E8'
const DK = '#2C2416'
const MD = '#6B5C3E'
const BD = 'rgba(201,168,76,0.3)'

const QS = [
  { text: "AIアートを作るとき、一番楽しいのはどんな瞬間ですか？", choices: [
    { text: "思い通りのプロンプトで理想の画像が生成できたとき", s: [3,0,1,1] },
    { text: "作った作品をSNSに投稿して反応をもらったとき", s: [0,1,1,3] },
    { text: "誰かに「これどうやって作るの？」と聞かれたとき", s: [1,0,3,1] },
    { text: "自分らしい世界観が統一されたフィードを眺めたとき", s: [0,3,0,2] },
  ]},
  { text: "友人にAIアートを紹介するとしたら、どんな伝え方をしますか？", choices: [
    { text: "「こういうプロンプトを書くとこんな画像が出るよ」と具体的に説明する", s: [3,0,2,0] },
    { text: "「こんな作品集があるよ」と自分の作品や商品を見せる", s: [0,2,0,3] },
    { text: "「一緒にやってみよう、まずここから」と手順を教える", s: [0,0,3,1] },
    { text: "「こんな世界観のものが作れるよ」とビジュアルで魅せる", s: [1,3,0,2] },
  ]},
  { text: "デジタルコンテンツを作るとしたら、どんな形が一番しっくりきますか？", choices: [
    { text: "プロンプト集・テクニック系PDFなど「使える情報」をまとめたもの", s: [3,1,2,0] },
    { text: "Canvaテンプレートや素材集など「すぐ使えるデザイン」", s: [0,3,0,1] },
    { text: "動画講座・ワークシートなど「段階的に学べるもの」", s: [1,0,3,1] },
    { text: "世界観ブックや診断コンテンツなど「自分らしさを見つけるもの」", s: [0,1,1,3] },
  ]},
  { text: "SNSで発信するとき、自然と多くなるのはどんな内容ですか？", choices: [
    { text: "プロンプトのコツや生成AIの使い方", s: [3,0,2,0] },
    { text: "作品のビフォーアフターやデザインの見せ方", s: [0,3,0,2] },
    { text: "初心者向けの解説や「やってみた」レポート", s: [1,0,3,1] },
    { text: "自分の世界観・日常・こだわりを伝える投稿", s: [0,1,0,3] },
  ]},
  { text: "「この人のコンテンツを買おう」と思う瞬間はどんなときですか？", choices: [
    { text: "すぐに使える具体的なノウハウが詰まっていると感じたとき", s: [3,1,2,0] },
    { text: "デザインがおしゃれで、自分のブランドに合いそうなとき", s: [0,3,0,2] },
    { text: "丁寧に教えてくれる人柄や信頼感を感じたとき", s: [0,0,3,2] },
    { text: "その人の世界観に惹かれて「この人から買いたい」と思ったとき", s: [0,1,1,3] },
  ]},
  { text: "自分が一番得意だと思うことは何ですか？", choices: [
    { text: "物事を分解して、再現性のある方法に落とし込むこと", s: [3,0,2,0] },
    { text: "視覚的に美しくまとめて、使いやすい形にすること", s: [0,3,0,1] },
    { text: "わかりやすく説明して、人の理解をサポートすること", s: [1,0,3,1] },
    { text: "自分のこだわりや感性を言葉とビジュアルで表現すること", s: [0,1,0,3] },
  ]},
  { text: "将来的にどんな形で収益を増やしていきたいですか？", choices: [
    { text: "コンテンツを積み上げて、ストック型の収益を作りたい", s: [3,2,1,1] },
    { text: "テンプレートや素材を量産して、プラットフォームで稼ぎたい", s: [1,3,0,1] },
    { text: "講座・レッスンでリピーターを増やして安定させたい", s: [0,0,3,2] },
    { text: "ブランドを育てて、自分の世界観ごと商品にしたい", s: [0,1,1,3] },
  ]},
  { text: "あなたにとって「理想のお客さん」はどんな人ですか？", choices: [
    { text: "「すぐに使えるノウハウを探している」という効率重視の人", s: [3,1,1,0] },
    { text: "「おしゃれなデザインを手軽に使いたい」というクリエイター", s: [0,3,0,1] },
    { text: "「ゼロから丁寧に学びたい」という初心者・初学者", s: [1,0,3,1] },
    { text: "「自分らしい発信や作品を作りたい」という感性重視の人", s: [0,1,1,3] },
  ]},
]

const TYPES = [
  {
    name: 'プロンプト販売型', sub: 'Prompt Specialist', color: '#4A6B8A',
    colorName: 'Ink Blue', colorMeaning: '知性・精度・信頼感を表す色',
    desc: 'プロンプトの構造や再現性を見つけ出す分析力が強み。「なぜこの画像が生成されるのか」を言語化できるあなたは、同じ悩みを持つ人に"使えるノウハウ"として届けることができます。ストック型コンテンツとの相性が特に良いタイプです。',
    strengths: ['具体的なプロンプト集・テクニックPDFが強い', 'note有料記事・まとめ系コンテンツで稼ぎやすい', '「再現性のある情報」を求めるユーザーに刺さる', 'SNSでのノウハウ発信が集客につながりやすい'],
    cta: 'あなたのプロンプト知識は、そのまま商品になります。',
    ctaSub: 'デジタル販売の始め方をnoteで公開中。プロンプト販売型の方に向けたロードマップを詳しく解説しています。',
  },
  {
    name: 'テンプレ販売型', sub: 'Template Creator', color: '#D4A96A',
    colorName: 'Blush Petal', colorMeaning: '親しみ・使いやすさ・温かさを表す色',
    desc: '視覚的センスと「使いやすさ」を両立させるのが得意なあなた。作った作品をそのまま商品にできるテンプレート販売は、あなたの強みを最大限に活かせる形です。CanvaやAIアート素材の需要は今まさに急増中。',
    strengths: ['Canvaテンプレート・AIアート素材集が得意', '視覚的な美しさがそのまま商品の訴求力になる', '1度作れば繰り返し販売できるストック型収益', 'STORESやBASEとの相性が抜群'],
    cta: 'あなたのデザインセンスは、そのまま商品になります。',
    ctaSub: 'テンプレ販売型の方向けに、商品化のステップをnoteで公開中。',
  },
  {
    name: '教育型', sub: 'Education Creator', color: '#C4A882',
    colorName: 'Warm Ivory', colorMeaning: '信頼・温かさ・安心感を表す色',
    desc: '人に伝える・教える・サポートすることに自然な喜びを感じるあなた。「わかりやすく説明できる力」は、デジタルコンテンツの中でも特に高単価になりやすい資質です。講座・ワークショップ・レッスンで安定した収益を作れるタイプ。',
    strengths: ['動画講座・ワークシート・テキスト講座が得意', 'リピーターが生まれやすく、安定した収益に繋がる', '信頼関係が売上に直結するモデルに向いている', '「教えてもらいたい」と思わせる発信が自然にできる'],
    cta: 'あなたの「教える力」は、最も価値あるコンテンツです。',
    ctaSub: '講座設計の考え方をnoteで公開中。安定収益を作るための具体的なロードマップを解説しています。',
  },
  {
    name: '世界観ブランド型', sub: 'World View Brand', color: '#C4929A',
    colorName: 'Dusty Rose', colorMeaning: '感性・唯一性・上質さを表す色',
    desc: '「この人から買いたい」と思わせる感性と発信力があなたの最大の武器。商品の中身よりも、あなた自身の世界観が購買動機になります。カラーパレット・世界観設計・診断コンテンツなど、「自分らしさ」を商品にできる最も独自性の高いタイプです。',
    strengths: ['世界観ブック・診断コンテンツが強い', 'ブランドの一貫性が積み重なるほど資産になる', '「この人にしかできない」という唯一性で差別化できる', 'コミュニティ・サロン・継続課金との相性が良い'],
    cta: 'あなたの世界観は、そのまま最強のブランドです。',
    ctaSub: '世界観設計の始め方をnoteで詳しく解説中。カラーパレット設計も紹介しています。',
  },
]

function App() {
  const [screen, setScreen] = useState('start')
  const [qIdx, setQIdx] = useState(0)
  const [sc, setSc] = useState([0,0,0,0])
  const [res, setRes] = useState(null)

  const onStart = () => { setSc([0,0,0,0]); setQIdx(0); setScreen('quiz') }

  const onSelect = (s) => {
    const next = sc.map((v,i) => v + s[i])
    setSc(next)
    const nq = qIdx + 1
    if (nq < QS.length) {
      setQIdx(nq)
    } else {
      setScreen('loading')
      const best = next.reduce((b,v,i) => v > next[b] ? i : b, 0)
      setTimeout(() => { setRes(TYPES[best]); setScreen('result') }, 1600)
    }
  }

  const onRetry = () => { setScreen('start') }

  if (screen === 'start') return <Start onStart={onStart} />
  if (screen === 'quiz') return <Quiz q={QS[qIdx]} idx={qIdx} total={QS.length} onSelect={onSelect} />
  if (screen === 'loading') return <Loading />
  if (screen === 'result') return <Result type={res} onRetry={onRetry} />
  return null
}

function Start({ onStart }) {
  return (
    <div style={{minHeight:'100vh',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',textAlign:'center',padding:'60px 28px',background:'radial-gradient(ellipse at 30% 20%, rgba(201,168,76,0.07) 0%, transparent 55%), #FDFAF4'}}>
      <p style={{fontFamily:"'Cormorant Garamond', serif",fontStyle:'italic',color:G,fontSize:'12px',letterSpacing:'0.35em',marginBottom:'28px'}}>— Content Strength Diagnosis —</p>
      <h1 style={{fontWeight:300,fontSize:'clamp(20px,5vw,28px)',lineHeight:1.75,color:DK,marginBottom:'20px'}}>
        あなたの<span style={{color:G,borderBottom:'1px solid rgba(201,168,76,0.4)',paddingBottom:'1px'}}>"強みコンテンツ"</span>は<br/>どのタイプ？
      </h1>
      <p style={{fontSize:'13px',color:MD,lineHeight:1.95,marginBottom:'44px',letterSpacing:'0.05em'}}>
        AIアートで何を販売すると輝けるか。<br/>8つの質問から、あなたの強みタイプと<br/>相性のいいカラーパレットを診断します。
      </p>
      <div style={{width:'48px',height:'1px',background:'linear-gradient(90deg, transparent, '+G+', transparent)',margin:'0 auto 44px'}} />
      <button onClick={onStart} style={{background:'linear-gradient(135deg,#C9A84C 0%,#E8D5A3 50%,#C9A84C 100%)',color:DK,fontFamily:"'Noto Serif JP', serif",fontSize:'14px',letterSpacing:'0.22em',padding:'18px 52px',border:'none',cursor:'pointer',boxShadow:'0 4px 20px rgba(201,168,76,0.25)'}}>
        診断をはじめる
      </button>
      <p style={{fontSize:'11px',color:MD,marginTop:'18px',letterSpacing:'0.05em'}}>所要時間 約2分・全8問</p>
    </div>
  )
}

function Quiz({ q, idx, total, onSelect }) {
  const pct = Math.round((idx / total) * 100)
  return (
    <div style={{minHeight:'100vh',paddingBottom:'60px'}}>
      <div style={{position:'fixed',top:0,left:0,right:0,height:'2px',background:'rgba(201,168,76,0.15)',zIndex:100}}>
        <div style={{height:'100%',width:pct+'%',background:'linear-gradient(90deg,'+GL+','+G+')',transition:'width 0.5s ease'}} />
      </div>
      <div style={{maxWidth:'640px',margin:'0 auto',padding:'0 24px'}}>
        <div style={{textAlign:'center',padding:'44px 0 36px'}}>
          <span style={{fontFamily:"'Cormorant Garamond', serif",fontStyle:'italic',color:G,fontSize:'12px',letterSpacing:'0.3em',display:'block',marginBottom:'18px'}}>
            Question {idx+1} / {total}
          </span>
          <p style={{fontSize:'clamp(14px,3.5vw,17px)',fontWeight:300,lineHeight:1.9,color:DK}}>{q.text}</p>
        </div>
        <div style={{display:'flex',flexDirection:'column',gap:'12px'}}>
          {q.choices.map((c,i) => (
            <button key={i} onClick={() => onSelect(c.s)}
              style={{background:OW,border:'1px solid '+BD,color:DK,fontFamily:"'Noto Serif JP', serif",fontSize:'13px',fontWeight:300,lineHeight:1.75,padding:'18px 22px',textAlign:'left',cursor:'pointer',animation:'fadeUp 0.4s '+(0.06*i+0.05)+'s both',transition:'background 0.2s, border-color 0.2s'}}
              onMouseEnter={e=>{e.currentTarget.style.background=GP;e.currentTarget.style.borderColor=G}}
              onMouseLeave={e=>{e.currentTarget.style.background=OW;e.currentTarget.style.borderColor=BD}}
            >{c.text}</button>
          ))}
        </div>
      </div>
    </div>
  )
}

function Loading() {
  return (
    <div style={{minHeight:'100vh',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
      <div style={{width:'48px',height:'48px',borderRadius:'50%',border:'1px solid '+GL,borderTopColor:G,animation:'spin 1.2s linear infinite',marginBottom:'24px'}} />
      <p style={{fontSize:'13px',color:MD,letterSpacing:'0.15em'}}>診断中...</p>
    </div>
  )
}

function Result({ type, onRetry }) {
  if (!type) return null
  return (
    <div style={{paddingBottom:'80px'}}>
      <div style={{background:'linear-gradient(160deg,'+DK+' 0%,#3D2F1A 100%)',padding:'56px 28px 44px',textAlign:'center',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.15) 0%, transparent 60%)',pointerEvents:'none'}} />
        <p style={{fontFamily:"'Cormorant Garamond', serif",fontStyle:'italic',color:GL,fontSize:'11px',letterSpacing:'0.4em',textTransform:'uppercase',marginBottom:'14px',position:'relative'}}>Your Content Type</p>
        <h2 style={{fontWeight:300,fontSize:'clamp(20px,5vw,26px)',position:'relative',marginBottom:'6px'}}>
          <span style={{color:GL}}>{type.name}</span>
        </h2>
        <p style={{fontSize:'11px',color:'rgba(232,213,163,0.7)',letterSpacing:'0.15em',fontFamily:"'Cormorant Garamond', serif",fontStyle:'italic',position:'relative',marginBottom:'16px'}}>{type.sub}</p>
        <div style={{display:'inline-block',fontSize:'11px',letterSpacing:'0.2em',color:GL,border:'1px solid rgba(201,168,76,0.4)',padding:'6px 20px',position:'relative'}}>
          Color : {type.colorName}
        </div>
      </div>

      <div style={{maxWidth:'600px',margin:'0 auto',padding:'36px 24px 0'}}>
        <Sec label="About">
          <p style={{fontSize:'13px',fontWeight:300,lineHeight:2.0,color:DK}}>{type.desc}</p>
        </Sec>
        <Sec label="Strengths">
          <ul style={{listStyle:'none',display:'flex',flexDirection:'column',gap:'10px'}}>
            {type.strengths.map((s,i) => (
              <li key={i} style={{fontSize:'13px',fontWeight:300,color:MD,paddingLeft:'18px',position:'relative',lineHeight:1.8}}>
                <span style={{position:'absolute',left:0,color:G,fontSize:'8px',top:'7px'}}>◆</span>{s}
              </li>
            ))}
          </ul>
        </Sec>
        <Sec label="Your Color">
          <div style={{display:'flex',alignItems:'center',gap:'16px'}}>
            <div style={{width:'48px',height:'48px',background:type.color,border:'1px solid '+BD,flexShrink:0}} />
            <div>
              <p style={{fontSize:'14px',color:DK,fontWeight:400,marginBottom:'2px'}}>{type.colorName}</p>
              <p style={{fontSize:'12px',color:MD}}>{type.colorMeaning}</p>
            </div>
          </div>
        </Sec>
      </div>

      <div style={{margin:'36px 24px 0',background:'linear-gradient(135deg,#FDFAF4 0%,#F5EDD6 100%)',border:'1px solid '+GL,padding:'32px 24px',textAlign:'center',position:'relative',maxWidth:'600px',marginLeft:'auto',marginRight:'auto'}}>
        <div style={{position:'absolute',inset:'5px',border:'1px solid rgba(201,168,76,0.2)',pointerEvents:'none'}} />
        <p style={{fontSize:'14px',fontWeight:300,lineHeight:1.9,color:DK,marginBottom:'8px'}}>{type.cta}</p>
        <p style={{fontSize:'12px',color:MD,lineHeight:1.9,marginBottom:'24px'}}>{type.ctaSub}</p>
        <a href="https://note.com/msk_design33/n/n4c5237e344c6" target="_blank" rel="noopener noreferrer" style={{display:'inline-block',background:DK,color:GL,fontFamily:"'Noto Serif JP', serif",fontSize:'13px',letterSpacing:'0.18em',padding:'15px 36px',textDecoration:'none'}}>
          noteで詳しく見る →
        </a>
      </div>

      <div style={{textAlign:'center',marginTop:'20px'}}>
        <button onClick={onRetry} style={{background:'none',border:'none',fontFamily:"'Noto Serif JP', serif",fontSize:'12px',color:MD,cursor:'pointer',textDecoration:'underline',textUnderlineOffset:'3px',letterSpacing:'0.05em'}}>
          もう一度診断する
        </button>
      </div>
    </div>
  )
}

function Sec({ label, children }) {
  return (
    <div style={{marginBottom:'32px'}}>
      <p style={{fontFamily:"'Cormorant Garamond', serif",fontStyle:'italic',fontSize:'11px',letterSpacing:'0.3em',color:G,textTransform:'uppercase',marginBottom:'12px',display:'flex',alignItems:'center',gap:'12px'}}>
        {label}<span style={{flex:1,height:'1px',background:BD,display:'block'}} />
      </p>
      {children}
    </div>
  )
}

export default App
