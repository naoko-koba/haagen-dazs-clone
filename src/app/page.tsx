'use client';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white z-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <img
              src="https://www.haagen-dazs.co.jp/assets/images/common/logo.svg"
              alt="Häagen-Dazs"
              className="h-10"
            />
            <div className="hidden md:flex items-center gap-6 text-sm">
              <a href="#" className="hover:text-orange-600">ブランド<br/><span className="text-xs">Brand</span></a>
              <a href="#" className="hover:text-orange-600">商品情報<br/><span className="text-xs">Products</span></a>
              <a href="#" className="hover:text-orange-600">ギフト券<br/><span className="text-xs">Gift Ticket</span></a>
              <a href="#" className="hover:text-orange-600">キャンペーン<br/><span className="text-xs">Campaign</span></a>
              <a href="#" className="hover:text-orange-600">CM・コンテンツ<br/><span className="text-xs">CM・Contents</span></a>
              <a href="#" className="hover:text-orange-600">会社情報<br/><span className="text-xs">Company</span></a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="text-sm">お問い合わせ<br/><span className="text-xs">Contact</span></a>
            <a href="#" className="text-sm">オンラインショップ<br/><span className="text-xs">Online Shop</span></a>
          </div>
        </div>
      </nav>

      <main className="mt-20">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 overflow-hidden">
          {/* Decorative dots pattern */}
          <div className="absolute top-10 right-10 w-32 h-32 opacity-50">
            <svg viewBox="0 0 100 100" className="w-full h-full text-orange-700">
              {Array.from({ length: 50 }).map((_, i) => (
                <circle
                  key={i}
                  cx={((i % 10) * 10) + 5}
                  cy={(Math.floor(i / 10) * 20) + 5}
                  r="2"
                  fill="currentColor"
                />
              ))}
            </svg>
          </div>

          <div className="absolute bottom-20 left-10 w-40 h-40 opacity-50">
            <svg viewBox="0 0 100 100" className="w-full h-full text-orange-700">
              {Array.from({ length: 50 }).map((_, i) => (
                <circle
                  key={i}
                  cx={((i % 10) * 10) + 5}
                  cy={(Math.floor(i / 10) * 20) + 5}
                  r="2"
                  fill="currentColor"
                />
              ))}
            </svg>
          </div>

          {/* Decorative lines */}
          <svg className="absolute top-0 left-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <path d="M 0,200 L 100,100 L 200,300 L 300,150" stroke="#d97706" strokeWidth="3" fill="none"/>
            <path d="M 200,400 L 400,250 L 600,450" stroke="#d97706" strokeWidth="3" fill="none"/>
            <path d="M 800,300 L 1000,200 L 1200,400" stroke="#d97706" strokeWidth="3" fill="none"/>
          </svg>

          <div className="container mx-auto px-4 py-16 relative z-10">
            <div className="text-center mb-8">
              <div className="inline-block bg-white rounded-md px-4 py-2 mb-6 shadow-lg">
                <p className="text-sm text-orange-600">ハーゲンダッツ一番摘み</p>
              </div>

              <div className="max-w-3xl mx-auto">
                <div className="bg-white/95 backdrop-blur-sm rounded-lg p-8 shadow-2xl mb-8 relative">
                  <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                    カリッと<br/>
                    楽しく、とろりと<br/>
                    濃厚な味わい
                  </h1>
                </div>

                {/* Product Image */}
                <div className="mb-8">
                  <img
                    src="https://www.haagen-dazs.co.jp/products/uploads/images/crunchy-almond-caramel_item.png"
                    alt="クランチアーモンドキャラメル"
                    className="w-64 md:w-80 mx-auto drop-shadow-2xl"
                  />
                </div>

                <div className="inline-block bg-yellow-400 text-orange-900 rounded-full px-6 py-2 mb-6 font-bold shadow-lg">
                  期間限定
                </div>

                <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 drop-shadow-lg">
                  クランチアーモンド<br/>
                  キャラメル
                </h2>

                {/* Floating almonds decoration */}
                <div className="flex justify-center gap-4 mb-8">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-12 bg-amber-700 rounded-full opacity-80 transform rotate-12"
                      style={{
                        animation: `float ${2 + i * 0.3}s ease-in-out infinite`,
                        animationDelay: `${i * 0.2}s`
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Zigzag divider */}
          <div className="relative">
            <svg className="w-full h-12" preserveAspectRatio="none" viewBox="0 0 1200 60" xmlns="http://www.w3.org/2000/svg">
              <path d="M 0,30 L 40,0 L 80,30 L 120,0 L 160,30 L 200,0 L 240,30 L 280,0 L 320,30 L 360,0 L 400,30 L 440,0 L 480,30 L 520,0 L 560,30 L 600,0 L 640,30 L 680,0 L 720,30 L 760,0 L 800,30 L 840,0 L 880,30 L 920,0 L 960,30 L 1000,0 L 1040,30 L 1080,0 L 1120,30 L 1160,0 L 1200,30 L 1200,60 L 0,60 Z" fill="white"/>
            </svg>
          </div>
        </section>

        {/* Product Description Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center space-y-6">
              <p className="text-lg text-gray-700">アーモンドのほどよい塩味とカリカリ食感。</p>
              <p className="text-lg text-gray-700">キャラメルのほろ苦さと濃厚感。</p>
              <p className="text-lg text-gray-700">食感と味わいのバランスで、</p>
              <p className="text-lg text-gray-700">やみつきになるおいしさを追求しました。</p>

              <div className="my-12">
                <img
                  src="https://www.haagen-dazs.co.jp/products/uploads/images/crunchy-almond-caramel_visual.png"
                  alt="Product"
                  className="w-full max-w-md mx-auto rounded-lg shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Orange Section with Caramel Sauce */}
        <section className="relative bg-gradient-to-br from-orange-400 to-orange-600 py-16 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full">
              <path d="M 0,200 L 100,100 L 200,300 L 300,150" stroke="#d97706" strokeWidth="3" fill="none"/>
            </svg>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-lg p-8 shadow-xl mb-8">
                <div className="text-center">
                  <img
                    src="https://www.haagen-dazs.co.jp/products/uploads/images/crunchy-almond-caramel_caramel.png"
                    alt="Caramel"
                    className="w-48 mx-auto mb-6"
                  />
                  <h3 className="text-2xl font-bold text-orange-900 mb-4">キャラメルソース</h3>
                  <p className="text-gray-700 mb-2">アイスクリームの上に</p>
                  <p className="text-gray-700 mb-2">とろ〜りとかかった、</p>
                  <p className="text-gray-700 mb-2">ほろ苦い味わいのキャラメルソース。</p>
                  <p className="text-gray-700">フタを開けた瞬間から心が躍り、</p>
                  <p className="text-gray-700">見た目にも贅沢感。</p>
                </div>
              </div>
            </div>
          </div>

          {/* Zigzag divider */}
          <div className="relative mt-8">
            <svg className="w-full h-12" preserveAspectRatio="none" viewBox="0 0 1200 60" xmlns="http://www.w3.org/2000/svg">
              <path d="M 0,0 L 40,30 L 80,0 L 120,30 L 160,0 L 200,30 L 240,0 L 280,30 L 320,0 L 360,30 L 400,0 L 440,30 L 480,0 L 520,30 L 560,0 L 600,30 L 640,0 L 680,30 L 720,0 L 760,30 L 800,0 L 840,30 L 880,0 L 920,30 L 960,0 L 1000,30 L 1040,0 L 1080,30 L 1120,0 L 1160,30 L 1200,0 L 1200,60 L 0,60 Z" fill="white"/>
            </svg>
          </div>
        </section>

        {/* Ingredients Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-orange-900 mb-4">キャラメル<br/>アイスクリーム</h3>
                  <p className="text-gray-700 text-sm">甘くて濃厚な味わい、</p>
                  <p className="text-gray-700 text-sm">アーモンドの塩味とソースの</p>
                  <p className="text-gray-700 text-sm">ほろ苦さとのバランスで、</p>
                  <p className="text-gray-700 text-sm">思わずみつめたくなる。</p>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold text-orange-900 mb-4">キャンディング（飴がけ）<br/>アーモンド</h3>
                  <p className="text-gray-700 text-sm">カリッとした食感と</p>
                  <p className="text-gray-700 text-sm">炒りたてのような香ばしさ。</p>
                  <p className="text-gray-700 text-sm">塩味も絶妙でクセになる！</p>
                </div>
              </div>

              {/* Candy Almond Detail */}
              <div className="bg-orange-50 rounded-lg p-8 mb-8">
                <div className="bg-orange-500 text-white inline-block px-4 py-2 rounded-full text-sm font-bold mb-4">
                  キャンディング<br/>アーモンド
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-4">カリカリ食感のひみつ</h4>
                <p className="text-gray-700 text-sm mb-4">砕いて細かけしたアーモンドを<br/>ホワイトチョコレートでるさにコーティング。<br/>アイスクリームの中でも<br/>カリカリ食感を楽しめます。</p>

                <div className="mt-6">
                  <p className="text-xs text-gray-500 mb-2">※イメージ</p>
                  <div className="bg-white rounded-lg p-4 inline-block">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-20 rounded-full bg-orange-400 relative overflow-hidden">
                        <div className="absolute inset-2 bg-amber-600 rounded-full"></div>
                        <div className="absolute inset-4 bg-orange-300 rounded-full"></div>
                      </div>
                      <div className="text-left text-sm">
                        <p className="border-l-2 border-dotted border-gray-400 pl-2 mb-1">アーモンド</p>
                        <p className="border-l-2 border-dotted border-gray-400 pl-2 mb-1">キャンディコーティング</p>
                        <p className="border-l-2 border-dotted border-gray-400 pl-2">ホワイトチョコレート<br/>コーティング</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Zigzag divider */}
          <div className="relative">
            <svg className="w-full h-12" preserveAspectRatio="none" viewBox="0 0 1200 60" xmlns="http://www.w3.org/2000/svg">
              <path d="M 0,30 L 40,0 L 80,30 L 120,0 L 160,30 L 200,0 L 240,30 L 280,0 L 320,30 L 360,0 L 400,30 L 440,0 L 480,30 L 520,0 L 560,30 L 600,0 L 640,30 L 680,0 L 720,30 L 760,0 L 800,30 L 840,0 L 880,30 L 920,0 L 960,30 L 1000,0 L 1040,30 L 1080,0 L 1120,30 L 1160,0 L 1200,30 L 1200,60 L 0,60 Z" fill="#f97316"/>
            </svg>
          </div>
        </section>

        {/* Customer Reviews Section */}
        <section className="relative bg-gradient-to-br from-orange-500 to-orange-600 py-16 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full">
              <path d="M 0,200 L 200,100 L 400,300" stroke="#d97706" strokeWidth="3" fill="none"/>
            </svg>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <h2 className="text-3xl font-bold text-white text-center mb-12">お客様の声</h2>

            <div className="max-w-2xl mx-auto space-y-6">
              {[
                'アーモンドのカリカリ感と塩気がキャラメルに合う',
                'いろんな食感と味わいで最後まで飽きずに食べられました',
                'アーモンドの大きさがちょうどよく満足度が高い',
                'ソースの甘さとほろ苦さにアーモンドのカリッと食感が絶妙'
              ].map((review, i) => (
                <div key={i} className="bg-white rounded-lg p-6 shadow-xl transform hover:scale-105 transition-transform">
                  <p className="text-gray-800 text-center">{review}</p>
                </div>
              ))}
            </div>

            <p className="text-white text-center mt-8 text-sm">※お客様の声の一部を掲載しています</p>
          </div>

          {/* Zigzag divider */}
          <div className="relative mt-12">
            <svg className="w-full h-12" preserveAspectRatio="none" viewBox="0 0 1200 60" xmlns="http://www.w3.org/2000/svg">
              <path d="M 0,0 L 40,30 L 80,0 L 120,30 L 160,0 L 200,30 L 240,0 L 280,30 L 320,0 L 360,30 L 400,0 L 440,30 L 480,0 L 520,30 L 560,0 L 600,30 L 640,0 L 680,30 L 720,0 L 760,30 L 800,0 L 840,30 L 880,0 L 920,30 L 960,0 L 1000,30 L 1040,0 L 1080,30 L 1120,0 L 1160,30 L 1200,0 L 1200,60 L 0,60 Z" fill="white"/>
            </svg>
          </div>
        </section>

        {/* New Products Link */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4 text-center">
            <a href="#" className="inline-block border-2 border-gray-800 text-gray-800 px-8 py-3 rounded hover:bg-gray-800 hover:text-white transition-colors">
              その他の新商品をチェックする &gt;
            </a>

            <div className="flex justify-center gap-6 mt-8">
              <a href="#" className="text-green-600 hover:opacity-80">
                <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="11" />
                </svg>
              </a>
              <a href="#" className="text-gray-900 hover:opacity-80">
                <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="11" />
                </svg>
              </a>
              <a href="#" className="text-blue-600 hover:opacity-80">
                <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="11" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* Product Info Section */}
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Mini Cup</h3>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">クランチアーモンドキャラメル</h2>
              <button className="border-2 border-gray-800 text-gray-800 px-6 py-2 rounded-full hover:bg-gray-800 hover:text-white transition-colors">
                成分・アレルギー情報 ⊕
              </button>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="py-16 bg-white border-t border-gray-200">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">
                <span className="inline-block w-8 h-8 border-2 border-gray-900 rounded-full mr-2"></span>
                Related Products <span className="text-sm text-gray-500">関連商品</span>
              </h2>
              <a href="#" className="text-gray-900 hover:text-orange-600">全商品一覧を見る →</a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center group cursor-pointer">
                <div className="bg-gray-100 rounded-lg p-6 mb-4 group-hover:bg-gray-200 transition-colors">
                  <img
                    src="https://www.haagen-dazs.co.jp/products/uploads/images/20190601_05.png"
                    alt="マカデミアナッツ"
                    className="w-full"
                  />
                </div>
                <h3 className="font-bold text-gray-900">マカデミアナッツ</h3>
              </div>
            </div>
          </div>
        </section>

        {/* Recommend Contents */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              <span className="inline-block w-8 h-8 border-2 border-gray-900 rounded-full mr-2"></span>
              Recommend Contents <span className="text-sm text-gray-500">おすすめコンテンツ</span>
            </h2>

            <div className="bg-gray-100 rounded-lg p-8 flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/2">
                <img
                  src="https://www.haagen-dazs.co.jp/brand/special/haagenheart/images/kv.jpg"
                  alt="Special"
                  className="rounded-lg shadow-lg w-full"
                />
              </div>
              <div className="md:w-1/2">
                <p className="text-sm text-gray-600 mb-2">Special</p>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">幸せのハーゲンハート探し</h3>
                <a href="#" className="inline-block border-2 border-gray-800 text-gray-800 px-6 py-2 rounded-full hover:bg-gray-800 hover:text-white transition-colors">
                  View More →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Products Category */}
        <section className="py-16 bg-white border-t border-gray-200">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">
                <span className="inline-block w-8 h-8 border-2 border-gray-900 rounded-full mr-2"></span>
                Products Category <span className="text-sm text-gray-500">商品カテゴリ</span>
              </h2>
              <a href="#" className="text-gray-900 hover:text-orange-600">すべての商品を見る →</a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { name: '新商品', img: 'https://www.haagen-dazs.co.jp/products/uploads/images/category_new.png' },
                { name: 'ミニカップ', img: 'https://www.haagen-dazs.co.jp/products/uploads/images/category_minicup.png' },
                { name: 'グリーンクラフト', img: 'https://www.haagen-dazs.co.jp/products/uploads/images/category_greencraft.png' },
                { name: 'クリスピーサンド', img: 'https://www.haagen-dazs.co.jp/products/uploads/images/category_crispysand.png' },
                { name: 'バー', img: 'https://www.haagen-dazs.co.jp/products/uploads/images/category_bar.png' },
                { name: 'アソートボックス', img: 'https://www.haagen-dazs.co.jp/products/uploads/images/category_assortbox.png' },
                { name: 'パイント', img: 'https://www.haagen-dazs.co.jp/products/uploads/images/category_pint.png' },
                { name: 'ギフト券', img: 'https://www.haagen-dazs.co.jp/products/uploads/images/category_gift.png' }
              ].map((category, i) => (
                <div key={i} className="text-center group cursor-pointer">
                  <div className="bg-gray-100 rounded-lg p-6 mb-4 group-hover:bg-gray-200 transition-colors">
                    <img
                      src={category.img}
                      alt={category.name}
                      className="w-full"
                    />
                  </div>
                  <h3 className="font-bold text-gray-900">{category.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#eee8db] py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <p className="text-sm text-gray-600 mb-4">トップページ・商品情報・クランチアーモンドキャラメル</p>
            <img
              src="https://www.haagen-dazs.co.jp/assets/images/common/logo.svg"
              alt="Häagen-Dazs"
              className="h-12 mx-auto"
            />
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="font-bold text-gray-900 mb-4">Brand</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-orange-600">ハーゲンダッツ ブランド</a></li>
                <li><a href="#" className="hover:text-orange-600">CMギャラリー</a></li>
                <li><a href="#" className="hover:text-orange-600">スペシャルコンテンツ</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-4">Products <span className="text-sm text-gray-500">商品紹介</span></h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-orange-600">すべての商品</a></li>
                <li><a href="#" className="hover:text-orange-600">新商品</a></li>
                <li><a href="#" className="hover:text-orange-600">ミニカップ</a></li>
                <li><a href="#" className="hover:text-orange-600">グリーンクラフト</a></li>
                <li><a href="#" className="hover:text-orange-600">クリスピーサンド</a></li>
                <li><a href="#" className="hover:text-orange-600">バー</a></li>
                <li><a href="#" className="hover:text-orange-600">アソートボックス</a></li>
                <li><a href="#" className="hover:text-orange-600">パイント</a></li>
                <li><a href="#" className="hover:text-orange-600">その他</a></li>
                <li><a href="#" className="hover:text-orange-600">ギフト券</a></li>
                <li><a href="#" className="hover:text-orange-600">成分・アレルギー情報</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-4">Arrange Recipes <span className="text-sm text-gray-500">アレンジレシピ</span></h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-orange-600">アレンジレシピ一覧</a></li>
              </ul>

              <h3 className="font-bold text-gray-900 mt-6 mb-4">Contact <span className="text-sm text-gray-500">お問い合わせ</span></h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-orange-600">よくあるご質問</a></li>
                <li><a href="#" className="hover:text-orange-600">お問い合わせ</a></li>
                <li><a href="#" className="hover:text-orange-600">お電話・お手紙</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 mb-4">Campaign <span className="text-sm text-gray-500">キャンペーン</span></h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-orange-600">キャンペーン一覧</a></li>
              </ul>

              <h3 className="font-bold text-gray-900 mt-6 mb-4">Online Shop</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-orange-600">ギフトセットをご購入の方</a></li>
                <li><a href="#" className="hover:text-orange-600">ギフト券をご購入の方</a></li>
              </ul>

              <h3 className="font-bold text-gray-900 mt-6 mb-4">Digital Gift</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-orange-600">ソーシャルギフト（個人向け）</a></li>
                <li><a href="#" className="hover:text-orange-600">Smartハーゲンダッツギフト（法人向け）</a></li>
              </ul>

              <h3 className="font-bold text-gray-900 mt-6 mb-4">Official App</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-orange-600">公式アプリ登録</a></li>
              </ul>

              <h3 className="font-bold text-gray-900 mt-6 mb-4">Follow Us</h3>
              <div className="flex gap-3">
                <a href="#" className="text-green-600 hover:opacity-80">LINE</a>
                <a href="#" className="text-gray-900 hover:opacity-80">X</a>
                <a href="#" className="text-pink-600 hover:opacity-80">Instagram</a>
                <a href="#" className="text-blue-600 hover:opacity-80">Facebook</a>
                <a href="#" className="text-red-600 hover:opacity-80">YouTube</a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-300 pt-8">
            <h3 className="font-bold text-gray-900 mb-6">Corporate</h3>

            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <h4 className="font-bold text-gray-900 mb-3">Company <span className="text-sm text-gray-500">企業情報</span></h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><a href="#" className="hover:text-orange-600">企業理念</a></li>
                  <li><a href="#" className="hover:text-orange-600">会社概要</a></li>
                  <li><a href="#" className="hover:text-orange-600">沿革</a></li>
                  <li><a href="#" className="hover:text-orange-600">Why Häagen-Dazs Japan?</a></li>
                  <li><a href="#" className="hover:text-orange-600">お客様満足への取り組み</a></li>
                  <li><a href="#" className="hover:text-orange-600">健康経営への取り組み</a></li>
                  <li><a href="#" className="hover:text-orange-600">調達基本方針</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-3">Quality <span className="text-sm text-gray-500">品質へのこだわり</span></h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><a href="#" className="hover:text-orange-600">ハーゲンダッツ・モーメントのために</a></li>
                  <li><a href="#" className="hover:text-orange-600">ハーゲンダッツバーチャル工場見学</a></li>
                  <li><a href="#" className="hover:text-orange-600">バニラの豆知識</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-3">Smiling Earth <span className="text-sm text-gray-500">地球と笑顔のために</span></h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><a href="#" className="hover:text-orange-600">草かな食体験のために</a></li>
                  <li><a href="#" className="hover:text-orange-600">アイスクリームスクール</a></li>
                  <li><a href="#" className="hover:text-orange-600">環境への取り組み</a></li>
                  <li><a href="#" className="hover:text-orange-600">支援活動</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-3">Recruit <span className="text-sm text-gray-500">採用情報</span></h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><a href="#" className="hover:text-orange-600">ハーゲンダッツ ジャパンの想い</a></li>
                  <li><a href="#" className="hover:text-orange-600">はたらく環境</a></li>
                  <li><a href="#" className="hover:text-orange-600">はたらく人々</a></li>
                  <li><a href="#" className="hover:text-orange-600">FAQ</a></li>
                </ul>

                <h4 className="font-bold text-gray-900 mt-6 mb-3">News Release <span className="text-sm text-gray-500">ニュースリリース</span></h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><a href="#" className="hover:text-orange-600">ニュースリリース一覧</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-300 pt-8 flex flex-wrap justify-between items-center text-sm text-gray-600">
            <div className="flex gap-6">
              <a href="#" className="hover:text-orange-600">このサイトについて</a>
              <a href="#" className="hover:text-orange-600">プライバシーポリシー</a>
              <a href="#" className="hover:text-orange-600">ソーシャルメディアポリシー</a>
            </div>
            <p>© Häagen-Dazs Japan, Incorporated. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(12deg);
          }
          50% {
            transform: translateY(-20px) rotate(12deg);
          }
        }
      `}</style>
    </div>
  );
}
