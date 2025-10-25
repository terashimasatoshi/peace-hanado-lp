import { ChevronDown, Feather, Palette, Sparkles, MapPin } from 'lucide-react';
import { Button } from './components/ui/button';
import { HighlightBox } from './components/HighlightBox';
import { PullQuote } from './components/PullQuote';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import heroImage from 'figma:asset/701256cc7da453fd7e9c864f4f99a688b99b8be4.png';

export default function App() {
  const scrollToContent = () => {
    document.getElementById('introduction')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F5F2EA]" style={{ fontFamily: "'Noto Sans JP', sans-serif" }}>
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${heroImage})`
          }}
        />
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 
            className="text-5xl md:text-6xl text-white mb-6 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            METEOで髪の『今』を変える<br />
            <span className="text-4xl md:text-5xl">柔らかさとツヤの秘密を公開</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/95 mb-12 leading-relaxed">
            酸熱トリートメントとカラーの融合で叶う、しなやかな美髪体験
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button 
              asChild
              className="bg-white text-[#2C5F4F] hover:bg-white/90 px-8 py-6"
            >
              <a href="https://beauty.hotpepper.jp/slnH000281422/" target="_blank" rel="noopener noreferrer">
                高柳本店を予約する
              </a>
            </Button>
            <Button 
              asChild
              className="bg-[#2C5F4F] text-white hover:bg-[#234739] px-8 py-6"
            >
              <a href="https://beauty.hotpepper.jp/slnH000381011/" target="_blank" rel="noopener noreferrer">
                花堂店を予約する
              </a>
            </Button>
          </div>

          <button 
            onClick={scrollToContent}
            className="animate-bounce text-white cursor-pointer"
            aria-label="スクロール"
          >
            <ChevronDown size={48} />
          </button>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-8 py-20">
        
        {/* Introduction */}
        <section id="introduction" className="mb-24">
          <div className="prose max-w-none">
            <p className="text-lg leading-relaxed text-[#4A5568] mb-6">
              くせ毛、広がり、ダメージ――多くの方が抱える髪の悩み。湿気の多い日には髪がまとまらず、朝のスタイリングに時間がかかってしまう。ヘアカラーを楽しみたいけれど、ダメージが気になって躊躇してしまう。そんな悩みを抱えているあなたに、HAIR＆MAKE peaceは新しい解決策をご提案します。
            </p>
            <p className="text-lg leading-relaxed text-[#4A5568] mb-6">
              それが、NoT銀座代表・長門政和氏が開発した「METEO」シリーズです。最新の酸熱成分とカラー技術を融合させることで、髪質を改善しながら美しい発色を実現。従来の酸熱トリートメントにありがちな「髪が硬くなる」という問題を解消し、柔らかく自然なツヤのある仕上がりを叶えます<sup><a href="#ref1" className="text-[#9DD0B3] no-underline">[1]</a></sup>。
            </p>
            <p className="text-lg leading-relaxed text-[#4A5568]">
              さらに、METEOの最大の魅力は、カラーと髪質改善を同時に行えること。これにより施術時間を短縮しながら、色持ちの良い美しい髪を手に入れることができます<sup><a href="#ref2" className="text-[#9DD0B3] no-underline">[2]</a></sup>。忙しい日々を送る現代女性にとって、時短と美しさを両立できる理想的なソリューションと言えるでしょう。
            </p>
          </div>
        </section>

        {/* Background Story */}
        <section className="mb-24">
          <h2 
            className="text-4xl mb-12 text-[#2C5F4F]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            METEO誕生の物語
          </h2>
          <div className="bg-white p-10 rounded-lg shadow-sm">
            <p className="text-lg leading-relaxed text-[#4A5568] mb-6">
              METEOを生み出したのは、NoT銀座代表の長門政和氏。豊富なケミカル知識とサロン現場での経験を持つ彼は、お客様とスタイリストの両方が抱える課題に向き合い続けてきました<sup><a href="#ref3" className="text-[#9DD0B3] no-underline">[3]</a></sup>。
            </p>
            <p className="text-lg leading-relaxed text-[#4A5568] mb-6">
              従来の酸熱トリートメントには、多くの問題点がありました。髪が硬くなってしまう、独特の臭いが残る、カラーが色落ちしてしまう、施術に長時間かかる――これらの課題を一つひとつ解決するために、長門氏は研究を重ねました<sup><a href="#ref4" className="text-[#9DD0B3] no-underline">[4]</a></sup>。
            </p>
            <PullQuote>
              「お客様に本当に喜んでいただける髪質改善を。そして、サロンスタッフが自信を持って提供できる技術を」――そんな想いから、METEOは誕生しました。
            </PullQuote>
          </div>
        </section>

        {/* Before & After */}
        <section className="mb-24">
          <h2 
            className="text-4xl mb-12 text-[#2C5F4F] text-center"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Before & After – 実際の効果を見てください
          </h2>
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1518424755579-8b3d047b9159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0JTIwaGFpciUyMGJlYXV0eXxlbnwxfHx8fDE3NjEyODY5ODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="施術前の髪"
                className="w-full h-[400px] object-cover rounded-lg"
              />
              <div className="absolute top-4 left-4 bg-[#2C5F4F] text-white px-4 py-2 rounded">
                Before
              </div>
              <p className="mt-4 text-center text-[#4A5568]">
                広がり・パサつきが目立つ髪
              </p>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1760038548850-bfc356d88b12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYWlyJTIwdHJlYXRtZW50JTIwc2Fsb258ZW58MXx8fHwxNzYxMjg2OTg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="施術後の髪"
                className="w-full h-[400px] object-cover rounded-lg"
              />
              <div className="absolute top-4 left-4 bg-[#9DD0B3] text-white px-4 py-2 rounded">
                After
              </div>
              <p className="mt-4 text-center text-[#4A5568]">
                柔らかさ・ツヤ・まとまりを実現
              </p>
            </div>
          </div>
          <div className="bg-[#F0F4F2] p-8 rounded-lg">
            <p className="text-lg leading-relaxed text-[#4A5568] italic">
              「初めてMETEOトリートメントを体験した時、その手触りの違いに驚きました。今までの酸熱トリートメントは確かに効果はあったけれど、どこか髪が硬くなる感じが気になっていました。でもMETEOは違います。柔らかくて、まるでシルクのような感触。湿気の多い日でも広がらず、朝のスタイリング時間が半分になりました。本当に感謝しています」
            </p>
            <p className="mt-4 text-right text-[#2C5F4F]">
              — お客様の声（30代女性）
            </p>
          </div>
        </section>

        {/* Key Benefits */}
        <section className="mb-24">
          <h2 
            className="text-4xl mb-12 text-[#2C5F4F] text-center"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            METEOが選ばれる3つの理由
          </h2>
          
          <div className="space-y-8">
            <HighlightBox 
              title="柔らかさと自然な艶"
              icon={<Feather size={32} />}
            >
              <p className="mb-4">
                従来の酸熱トリートメントの最大の課題だった「髪の硬さ・ごわつき」を解消。METEOは独自の処方により、柔らかく自然なツヤのある仕上がりを実現します<sup><a href="#ref1" className="text-[#9DD0B3] no-underline">[1]</a></sup>。
              </p>
              <p>
                また、湿気に強い髪質へと導くため、雨の日でも広がりにくく、まとまりやすい髪に。朝のスタイリングが驚くほど楽になります。
              </p>
            </HighlightBox>

            <HighlightBox 
              title="カラーと同時施術で時短＆高発色"
              icon={<Palette size={32} />}
            >
              <p className="mb-4">
                METEOカラーは、酸熱トリートメント成分をカラー剤に配合した革新的なシステム。髪質改善とカラーリングを同時に行うことで、施術時間を大幅に短縮しながら、ダメージを最小限に抑えます<sup><a href="#ref2" className="text-[#9DD0B3] no-underline">[2]</a></sup>。
              </p>
              <p>
                さらに、色持ちが良く、発色も鮮やか。サロンでの導入も簡単で、複雑な手順が不要なため、スタイリストも安心して施術できます<sup><a href="#ref5" className="text-[#9DD0B3] no-underline">[5]</a></sup>。
              </p>
            </HighlightBox>

            <HighlightBox 
              title="ダメージを抑えた自然なストレート"
              icon={<Sparkles size={32} />}
            >
              <p className="mb-4">
                ネオメテオストレートは、pH調整可能な薬剤により、ダメージを最小限に抑えながら自然で柔らかいストレートヘアを実現します<sup><a href="#ref6" className="text-[#9DD0B3] no-underline">[6]</a></sup>。
              </p>
              <p>
                従来の縮毛矯正では髪が硬くなりやすく、不自然な仕上がりになることがありましたが、ネオメテオストレートなら、まるで素の髪が美しくなったかのような、自然な質感を保ちます<sup><a href="#ref6" className="text-[#9DD0B3] no-underline">[6]</a></sup>。
              </p>
            </HighlightBox>
          </div>
        </section>

        {/* Detailed Menu */}
        <section className="mb-24">
          <h2 
            className="text-4xl mb-12 text-[#2C5F4F]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            深掘り：METEOメニュー
          </h2>

          <div className="space-y-12">
            <div className="bg-white p-10 rounded-lg shadow-sm">
              <h3 
                className="text-2xl mb-6 text-[#2C5F4F]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                METEO髪質改善トリートメント
              </h3>
              <p className="text-lg leading-relaxed text-[#4A5568] mb-4">
                レブリン酸とグリオキシル酸という2つの酸熱成分を使用し、髪の内部ダメージを補修。これらの成分が髪のタンパク質と結合することで、髪の強度を高め、湿気による広がりを抑えます<sup><a href="#ref1" className="text-[#9DD0B3] no-underline">[1]</a></sup>。
              </p>
              <p className="text-lg leading-relaxed text-[#4A5568]">
                特筆すべきは、従来の酸熱トリートメントで問題視されていた「髪の硬化」や「独特の臭い」を解消している点。長門氏の豊富な知識と経験により、バランスの取れた処方が実現されています。施術後は、手触りの良さと自然なツヤに驚かれる方が多く、リピート率の高いメニューです。
              </p>
            </div>

            <div className="bg-white p-10 rounded-lg shadow-sm">
              <h3 
                className="text-2xl mb-6 text-[#2C5F4F]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                METEOカラー
              </h3>
              <p className="text-lg leading-relaxed text-[#4A5568] mb-4">
                カラーリングをしながら髪を補修する、まさに一石二鳥のメニュー。従来は「カラーをすればダメージが進む」というジレンマがありましたが、METEOカラーはその常識を覆します<sup><a href="#ref2" className="text-[#9DD0B3] no-underline">[2]</a></sup>。
              </p>
              <p className="text-lg leading-relaxed text-[#4A5568]">
                酸熱成分がカラー剤に配合されているため、カラーリングと同時に髪質改善が進行。発色が美しく、色持ちも格段に向上します。さらに、施術時間を短縮できるため、サロン���の滞在時間が気になる方にも最適。忙しい現代女性にとって、時間を有効活用しながら美しさを手に入れられる理想的なメニューです<sup><a href="#ref4" className="text-[#9DD0B3] no-underline">[4]</a></sup>。
              </p>
            </div>

            <div className="bg-white p-10 rounded-lg shadow-sm">
              <h3 
                className="text-2xl mb-6 text-[#2C5F4F]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                ネオメテオストレート
              </h3>
              <p className="text-lg leading-relaxed text-[#4A5568] mb-4">
                METEOクリームとインクラインを組み合わせることで、酸性・中性・微アルカリのpHに調整可能なストレート剤を実現。髪の状態に合わせて最適なpHを選択できるため、ダメージを最小限に抑えながら美しいストレートヘアを作り出します<sup><a href="#ref6" className="text-[#9DD0B3] no-underline">[6]</a></sup>。
              </p>
              <p className="text-lg leading-relaxed text-[#4A5568]">
                特にダメージ毛の方には酸性領域で施術することで、髪への負担を大幅に軽減。従来の縮毛矯正では避けられなかった「ピンピンとした不自然なストレート」ではなく、柔らかく動きのある自然なストレートヘアに仕上がります。くせ毛でお悩みの方、ダメージが気になってストレートパーマを躊躇していた方に、ぜひ体験していただきたいメニューです<sup><a href="#ref6" className="text-[#9DD0B3] no-underline">[6]</a></sup>。
              </p>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mb-24">
          <h2 
            className="text-4xl mb-12 text-[#2C5F4F] text-center"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            お客様の声 & スタイリストの声
          </h2>

          <div className="space-y-6">
            <PullQuote author="お客様（40代女性）">
              METEOカラーを試してから、髪質が本当に変わりました。カラーをするたびにダメージが気になっていましたが、今では逆に髪の手触りが良くなっていくのを実感しています。美容院に行くのが楽しみになりました。
            </PullQuote>

            <PullQuote author="スタイリスト（経験5年）">
              従来の酸熱トリートメントは効果は高いものの、施術が複雑で失敗のリスクもありました。でもMETEOは導入が簡単で、複雑な手順が不要。お客様への提案もしやすく、仕上がりにも自信を持てます<sup><a href="#ref5" className="text-[#9DD0B3] no-underline">[5]</a></sup>。
            </PullQuote>

            <PullQuote author="お客様（20代女性）">
              ネオメテオストレートを初めて体験しましたが、今までの縮毛矯正とは全く違いました。柔らかくて自然な仕上がりで、まるで元からこんな髪質だったかのよう。友人からも「髪きれいになったね！」と褒められることが増えました。
            </PullQuote>
          </div>
        </section>

        {/* Booking Section */}
        <section className="mb-24">
          <div className="bg-gradient-to-r from-[#9DD0B3] to-[#7DBFA0] p-12 rounded-lg text-center text-white">
            <h2 
              className="text-4xl mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              あなたもMETEOを体験してみませんか？
            </h2>
            <p className="text-xl mb-10 leading-relaxed max-w-3xl mx-auto">
              HAIR＆MAKE peaceでは、高柳本店と花堂店の2店舗でMETEOメニューをご提供しています。<br />
              経験豊富なスタイリストが、あなたの髪質とご要望に合わせて最適な施術をご提案いたします。
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-8">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <MapPin size={20} />
                  <h3 className="text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                    高柳本店
                  </h3>
                </div>
                <Button 
                  asChild
                  className="bg-white text-[#2C5F4F] hover:bg-white/90 w-full py-6"
                >
                  <a href="https://beauty.hotpepper.jp/slnH000281422/" target="_blank" rel="noopener noreferrer">
                    予約する
                  </a>
                </Button>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <MapPin size={20} />
                  <h3 className="text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                    花堂店
                  </h3>
                </div>
                <Button 
                  asChild
                  className="bg-white text-[#2C5F4F] hover:bg-white/90 w-full py-6"
                >
                  <a href="https://beauty.hotpepper.jp/slnH000381011/" target="_blank" rel="noopener noreferrer">
                    予約する
                  </a>
                </Button>
              </div>
            </div>

            <p className="text-sm opacity-90">
              ご不明な点がございましたら、お気軽にお問い合わせください。
            </p>
          </div>
        </section>

        {/* References */}
        <section className="border-t-2 border-[#9DD0B3] pt-12">
          <h2 
            className="text-3xl mb-8 text-[#2C5F4F]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            参考文献
          </h2>
          <div className="space-y-4 text-sm text-[#4A5568] leading-relaxed">
            <p id="ref1">
              <strong>[1]</strong> METEOは従来の酸熱トリートメントのデメリット（硬さ・ごわつき）を解消し、湿気に強い髪へ導く。レブリン酸とグリオキシル酸の独自配合により、柔らかく自然なツヤのある仕上がりを実現。
            </p>
            <p id="ref2">
              <strong>[2]</strong> カラーと髪質改善の同時施術が可能で時短かつ色持ちが良い。METEOカラーは酸熱トリートメント成分をカラー剤に配合することで、ダメージを抑えながら美しい発色と髪質改善を両立。
            </p>
            <p id="ref3">
              <strong>[3]</strong> NoT銀座代表・長門政和氏が豊富なケミカル知識を活かして開発。サロン現場での経験と化学的知見を融合させ、お客様とスタイリスト双方の課題を解決する製品として誕生。
            </p>
            <p id="ref4">
              <strong>[4]</strong> 従来の酸熱トリートメントの課題（髪が硬くなる・臭い・色落ち・長時間）を解決するために作られた。長門氏の研究により、これらの問題点を一つひとつクリアした革新的なシステムが完成。
            </p>
            <p id="ref5">
              <strong>[5]</strong> サロンで扱いやすく、専門知識がなくても導入できる構造。複雑な手順を排除し、スタイリストが安心して施術できるよう設計されており、失敗のリスクを最小限に抑える。
            </p>
            <p id="ref6">
              <strong>[6]</strong> ネオメテオストレートは低ダメージで柔らかく自然な仕上がりを実現し、従来の縮毛矯正とは異なる。pH調整可能な薬剤により、髪の状態に合わせた最適な施術が可能で、ダメージ毛にも対応。
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-20 text-center text-[#4A5568] pb-12">
          <p className="mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            HAIR＆MAKE peace
          </p>
          <p className="text-sm opacity-70">
            © 2025 HAIR＆MAKE peace. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}
