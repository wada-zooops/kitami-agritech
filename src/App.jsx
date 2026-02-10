import React, { useState } from 'react';
import ChatBot from './components/ChatBot';
import ChallengeForm from './components/ChallengeForm';
import { ChevronRight, Sprout, Cpu, Users, TrendingUp, CheckCircle, Circle, Handshake, BookOpen, Code, TestTube, DollarSign, Rocket, FileText, Lightbulb, Package, Target, AlertCircle } from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('roadmap');
  const [completedSteps, setCompletedSteps] = useState([]);
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const roadmapSteps = [
    {
      id: 1,
      phase: 'Step 1',
      title: 'パートナー農家との出会い',
      duration: '1-2ヶ月',
      icon: Handshake,
      description: '一緒に課題解決に取り組んでくれる農家を見つける',
      tasks: [
        '農業現場でアルバイト・インターンをして現場を知る',
        '複数の農家と対話し、深い課題を持つ人を探す',
        '「一緒に解決しましょう」と言ってくれる1軒を見つける',
        '信頼関係を築き、定期的に訪問できる関係に'
      ],
      goal: '運命のパートナー農家1軒の確保',
      keypoint: '技術ありきではなく、まずは人と課題を理解することが最優先'
    },
    {
      id: 2,
      phase: 'Step 2',
      title: '課題の深掘りと仕様決め',
      duration: '2-3ヶ月',
      icon: Target,
      description: 'パートナー農家の課題を徹底的に理解し、何を作るか決める',
      tasks: [
        '農家の1日の作業を全て観察・記録',
        '困っていること、時間がかかること、ストレスを感じることをヒアリング',
        '「これが解決できたら最高」という課題を特定',
        '農家と一緒に「こういうシステムがあったら」を具体化'
      ],
      goal: '作るべきシステムの仕様が明確になる',
      keypoint: '農家の言葉をそのまま受け取らず、本質的な課題を見極める'
    },
    {
      id: 3,
      phase: 'Step 3',
      title: 'パートナー農家専用システム開発',
      duration: '6-8ヶ月',
      icon: Code,
      description: 'パートナー農家のためだけのシステムをゼロから作る',
      tasks: [
        '農家の圃場で実際に使いながらプロトタイプ開発',
        '毎週訪問してフィードバックをもらい改良を繰り返す',
        '「使いにくい」と言われたら即座に直す',
        '農家が自然に使えるUI/UXに磨き上げる'
      ],
      goal: 'パートナー農家が毎日使うシステムの完成',
      keypoint: '完璧を目指さず、まずは使ってもらって改善するサイクルを回す'
    },
    {
      id: 4,
      phase: 'Step 4',
      title: '長期運用と効果測定',
      duration: '6-12ヶ月',
      icon: TestTube,
      description: '1作期以上使ってもらい、本当に価値があるか検証',
      tasks: [
        '最低1シーズン（春夏 or 秋冬）通して使ってもらう',
        '導入前後の数値を徹底的に記録（時間、収量、コスト等）',
        '農家の率直な感想を動画・写真で記録',
        'トラブル対応とメンテナンスを継続'
      ],
      goal: '明確な成果が数値で証明できる状態',
      keypoint: '売上増や時間削減など、農家のROIを具体的に示せることが必須'
    },
    {
      id: 5,
      phase: 'Step 5',
      title: '商品化・汎用化の設計',
      duration: '3-4ヶ月',
      icon: Package,
      description: 'パートナー農家専用システムを他の農家にも売れる形にする',
      tasks: [
        'カスタム部分と汎用化できる部分を切り分ける',
        '他の農家でも使えるように設定・調整可能な仕様に',
        '量産を見据えた部品選定とコスト最適化',
        'マニュアル・サポート体制の整備'
      ],
      goal: '商品としてのパッケージ化完了',
      keypoint: 'パートナー農家の成功を再現できる仕組みに落とし込む'
    },
    {
      id: 6,
      phase: 'Step 6',
      title: '卒業前準備：法人設立と契約',
      duration: '2-3ヶ月',
      icon: Rocket,
      description: '起業の準備を整え、パートナー農家と正式契約',
      tasks: [
        '株式会社設立（卒業2-3ヶ月前）',
        'パートナー農家と年間保守契約を締結',
        '初期資金の確保（補助金・コンテスト・自己資金）',
        'チームメンバーの確保'
      ],
      goal: '卒業と同時にスタートできる体制',
      keypoint: 'パートナー農家が最初の顧客であり、成功事例でもある'
    },
    {
      id: 7,
      phase: 'Step 7',
      title: '紹介営業で2件目・3件目獲得',
      duration: '3-6ヶ月',
      icon: Users,
      description: 'パートナー農家の知人・仲間を紹介してもらう',
      tasks: [
        'パートナー農家に「知り合いの農家を紹介してください」と依頼',
        '成功事例（数値・動画・声）を武器に提案',
        '同じ作物・同じ地域の農家を優先的にアプローチ',
        '農家ごとの微調整・カスタマイズ対応'
      ],
      goal: '2-3件の契約獲得（年商200-400万円）',
      keypoint: '紹介営業の成約率は60-80%と非常に高い'
    },
    {
      id: 8,
      phase: 'Step 8',
      title: '横展開加速とスケール',
      duration: '6-12ヶ月',
      icon: TrendingUp,
      description: 'JA・農業組合・イベント出展で認知拡大',
      tasks: [
        'JA・農協経由で同作物農家にアプローチ',
        '農業展示会・イベントでの実機デモ',
        'Webサイト・SNSでの情報発信',
        '導入事例を増やして信頼性向上'
      ],
      goal: '10件以上の契約（年商1000-1500万円）',
      keypoint: '成功事例が増えるほど営業が楽になり、紹介も増える'
    }
  ];

  const [challengeLibrary, setChallengeLibrary] = useState([
    {
      id: 1,
      category: '環境管理',
      title: 'ハウス内温度・湿度の最適化',
      description: '夜間や不在時の温度管理が難しく、作物の品質にムラが出る',
      painPoints: [
        '夜中に何度も起きて温度確認',
        '温度変化で病気が発生しやすい',
        '換気のタイミングが分からない'
      ],
      possibleSolution: '温湿度センサー + 自動換気システム',
      difficulty: '初級〜中級',
      estimatedCost: '10万円〜',
      roi: '収量10-15%向上、労働時間週5時間削減',
      successCase: '静岡のトマト農家で夜間対応ゼロ、収穫量120%達成'
    },
    {
      id: 2,
      category: '水管理',
      title: '灌水タイミングの最適化',
      description: '水やりのタイミングと量が経験頼みで、無駄が多い',
      painPoints: [
        '水が多すぎて根腐れすることがある',
        '水不足で生育が遅れる',
        '毎日の水やりで時間を取られる'
      ],
      possibleSolution: '土壌湿度センサー + 自動灌水システム',
      difficulty: '中級',
      estimatedCost: '15万円〜',
      roi: '水使用量30%削減、労働時間週10時間削減',
      successCase: '長野のレタス農家で水道代40%削減、品質安定化'
    },
    {
      id: 3,
      category: '病害虫対策',
      title: '病害虫の早期発見',
      description: '病害虫に気づいた時には手遅れで、大きな被害が出る',
      painPoints: [
        '毎日全ての株をチェックするのは不可能',
        '初期症状を見逃して被害拡大',
        '農薬を撒くタイミングが遅れる'
      ],
      possibleSolution: 'カメラ + AI画像認識による自動検知',
      difficulty: '上級',
      estimatedCost: '30万円〜',
      roi: '被害面積50%削減、農薬コスト20%削減',
      successCase: '茨城のキャベツ農家で被害を早期発見、年間損失100万円削減'
    },
    {
      id: 4,
      category: '労働効率化',
      title: '作業記録の自動化',
      description: '毎日の作業記録が面倒で、データが蓄積されない',
      painPoints: [
        '手書きノートで後から見返せない',
        'いつ何をしたか忘れてしまう',
        '記録する時間がもったいない'
      ],
      possibleSolution: '音声入力 + クラウドデータベース',
      difficulty: '初級',
      estimatedCost: '5万円〜',
      roi: '記録時間90%削減、データ分析で作業改善',
      successCase: '愛知のイチゴ農家で作業の見える化、効率20%向上'
    },
    {
      id: 5,
      category: '生育管理',
      title: '収穫時期の予測',
      description: '収穫適期が読めず、出荷計画が立てられない',
      painPoints: [
        '収穫のタイミングが早すぎ/遅すぎ',
        '出荷先に日程を伝えられない',
        '労働力の確保が計画的にできない'
      ],
      possibleSolution: '環境データ + 生育モデルによる予測システム',
      difficulty: '中級〜上級',
      estimatedCost: '20万円〜',
      roi: '出荷ロス10%削減、価格の良い時期に出荷',
      successCase: '群馬のキュウリ農家で出荷計画が立ち、収益15%アップ'
    },
    {
      id: 6,
      category: '遠隔監視',
      title: '圃場の遠隔モニタリング',
      description: '圃場に行かないと状況が分からず、無駄な移動が多い',
      painPoints: [
        '離れた圃場を毎日見回る時間',
        '異常に気づくのが遅れる',
        '家にいても気になって落ち着かない'
      ],
      possibleSolution: 'カメラ + センサーデータのスマホ通知',
      difficulty: '初級〜中級',
      estimatedCost: '8万円〜',
      roi: '移動時間50%削減、異常への即座対応',
      successCase: '福岡の農家で複数圃場を効率管理、移動時間が1日2時間減'
    }
  ]);

  const addChallenge = (challenge) => {
    const id = Date.now();
    setChallengeLibrary((prev) => [{ id, ...challenge }, ...prev]);
    setShowForm(false);
  };

  const toggleStepComplete = (stepId) => {
    if (completedSteps.includes(stepId)) {
      setCompletedSteps(completedSteps.filter(id => id !== stepId));
    } else {
      setCompletedSteps([...completedSteps, stepId]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-lime-50">
      {/* Header */}
      <header className="bg-white border-b border-emerald-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-emerald-500 to-lime-600 p-2.5 rounded-xl shadow-lg">
                <Sprout className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-700 to-lime-700 bg-clip-text text-transparent">
                  AgriTech Co-Creation Platform
                </h1>
                <p className="text-sm text-emerald-600 font-medium">農家と作り、農家に売る</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500 mb-1">起業までの進捗</p>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-500 to-lime-600 transition-all duration-500"
                    style={{ width: `${(completedSteps.length / roadmapSteps.length) * 100}%` }}
                  />
                </div>
                <span className="text-lg font-bold text-emerald-600">
                  {completedSteps.length}/{roadmapSteps.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-emerald-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('roadmap')}
              className={`px-6 py-3 font-semibold transition-all ${
                activeTab === 'roadmap'
                  ? 'text-emerald-700 border-b-2 border-emerald-600'
                  : 'text-gray-500 hover:text-emerald-600'
              }`}
            >
              起業ロードマップ
            </button>
            <button
              onClick={() => setActiveTab('challenges')}
              className={`px-6 py-3 font-semibold transition-all ${
                activeTab === 'challenges'
                  ? 'text-emerald-700 border-b-2 border-emerald-600'
                  : 'text-gray-500 hover:text-emerald-600'
              }`}
            >
              農家の課題ライブラリ
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'roadmap' && (
          <div className="space-y-6">
            {/* Philosophy Banner */}
            <div className="bg-gradient-to-r from-emerald-600 to-lime-600 rounded-2xl p-8 text-white shadow-lg">
              <h2 className="text-3xl font-bold mb-3">農家と作り、農家に売る</h2>
              <p className="text-lg mb-4 opacity-90">
                1軒の農家と深く関わり、その農家のためだけのシステムを作る。<br />
                成功したら、そのシステムを商品化して他の農家に販売する。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                  <div className="text-3xl mb-2">🤝</div>
                  <h3 className="font-bold mb-1">共創</h3>
                  <p className="text-sm opacity-90">パートナー農家と一緒に作る</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                  <div className="text-3xl mb-2">✨</div>
                  <h3 className="font-bold mb-1">実証</h3>
                  <p className="text-sm opacity-90">本当に価値があるか検証する</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-lg p-4">
                  <div className="text-3xl mb-2">🚀</div>
                  <h3 className="font-bold mb-1">横展開</h3>
                  <p className="text-sm opacity-90">成功事例を武器に販売する</p>
                </div>
              </div>
            </div>

            {/* Roadmap Steps */}
            <div className="bg-white rounded-2xl shadow-md border border-emerald-100 p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">8ステップで起業する</h2>
              <p className="text-gray-600 mb-6">パートナー農家との出会いから、横展開まで</p>
              
              <div className="space-y-6">
                {roadmapSteps.map((step, index) => {
                  const isCompleted = completedSteps.includes(step.id);
                  const Icon = step.icon;
                  
                  return (
                    <div key={step.id} className="relative">
                      {/* Connecting Line */}
                      {index < roadmapSteps.length - 1 && (
                        <div className="absolute left-6 top-20 bottom-0 w-0.5 bg-gradient-to-b from-emerald-300 to-emerald-100" />
                      )}
                      
                      <div className={`relative transition-all ${
                        isCompleted 
                          ? 'bg-gradient-to-r from-emerald-50 to-lime-50 border-2 border-emerald-300' 
                          : 'bg-white border-2 border-gray-200 hover:border-emerald-200'
                      } rounded-xl p-6 shadow-sm hover:shadow-md`}>
                        <div className="flex gap-6">
                          {/* Step Icon and Number */}
                          <div className="flex-shrink-0">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-md mb-2 ${
                              isCompleted 
                                ? 'bg-gradient-to-br from-emerald-500 to-lime-600' 
                                : 'bg-gray-300'
                            }`}>
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <button
                              onClick={() => toggleStepComplete(step.id)}
                              className="ml-2 transition-transform hover:scale-110"
                            >
                              {isCompleted ? (
                                <CheckCircle className="w-6 h-6 text-emerald-500" />
                              ) : (
                                <Circle className="w-6 h-6 text-gray-300" />
                              )}
                            </button>
                          </div>
                          
                          {/* Content */}
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-1 rounded">
                                    {step.phase}
                                  </span>
                                  <span className="text-xs text-gray-500">
                                    所要期間: {step.duration}
                                  </span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-1">
                                  {step.title}
                                </h3>
                                <p className="text-gray-600 text-sm">{step.description}</p>
                              </div>
                            </div>
                            
                            {/* Tasks */}
                            <div className="mb-4">
                              <h4 className="text-sm font-semibold text-gray-700 mb-2">やること:</h4>
                              <ul className="space-y-2">
                                {step.tasks.map((task, i) => (
                                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                    <ChevronRight className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                                    <span>{task}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            
                            {/* Goal */}
                            <div className="bg-white rounded-lg p-3 mb-3 border-l-4 border-emerald-500">
                              <div className="flex items-start gap-2">
                                <Target className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                                <div>
                                  <span className="text-xs font-semibold text-gray-600">ゴール: </span>
                                  <span className="text-sm font-bold text-emerald-700">{step.goal}</span>
                                </div>
                              </div>
                            </div>
                            
                            {/* Key Point */}
                            <div className="bg-amber-50 rounded-lg p-3 border-l-4 border-amber-400">
                              <div className="flex items-start gap-2">
                                <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                                <div>
                                  <span className="text-xs font-semibold text-amber-700">重要: </span>
                                  <span className="text-sm text-amber-900">{step.keypoint}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Success Timeline */}
            <div className="bg-white rounded-2xl shadow-md border border-emerald-100 p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">想定される成長曲線</h2>
              <div className="space-y-4">
                {[
                  { period: '在学中（1-2年）', milestone: 'パートナー農家でシステム完成・効果実証', revenue: '0円', status: '準備期間' },
                  { period: '卒業直後', milestone: 'パートナー農家と正式契約', revenue: '年商50-100万円', status: '1件目' },
                  { period: '卒業後3-6ヶ月', milestone: '紹介で2-3件獲得', revenue: '年商200-400万円', status: '2-3件' },
                  { period: '卒業後1年', milestone: 'JA・イベント経由で拡大', revenue: '年商1000-1500万円', status: '10件以上' },
                  { period: '卒業後2年', milestone: '他地域・他作物展開', revenue: '年商3000-5000万円', status: '30-50件' }
                ].map((timeline, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-gradient-to-r from-emerald-50 to-white rounded-lg border border-emerald-200">
                    <div className="flex-shrink-0 w-32">
                      <p className="text-xs text-gray-500">時期</p>
                      <p className="font-bold text-gray-800">{timeline.period}</p>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-800 mb-1">{timeline.milestone}</p>
                      <div className="flex gap-2">
                        <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded font-semibold">
                          {timeline.revenue}
                        </span>
                        <span className="text-xs bg-lime-100 text-lime-700 px-2 py-1 rounded font-semibold">
                          {timeline.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'challenges' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-md border border-emerald-100 p-8">

              <div className="mb-6 flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">農家の課題ライブラリ</h2>
                  <p className="text-gray-600">
                    実際の農家が抱えている課題と、解決アプローチの例。パートナー農家を見つける時の参考に。
                  </p>
                </div>
                <div>
                  <button onClick={() => setShowForm((s) => !s)} className="px-3 py-2 bg-emerald-600 text-white rounded-md">課題を追加</button>
                </div>
              </div>

              {showForm && (
                <ChallengeForm onAdd={addChallenge} onCancel={() => setShowForm(false)} />
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {challengeLibrary.map((challenge) => (
                  <div
                    key={challenge.id}
                    onClick={() => setSelectedChallenge(challenge)}
                    className="bg-gradient-to-br from-white to-emerald-50 border-2 border-emerald-200 rounded-xl p-6 cursor-pointer transition-all hover:shadow-xl hover:scale-[1.02] hover:border-emerald-400"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-700">
                        {challenge.category}
                      </span>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                        challenge.difficulty === '初級' || challenge.difficulty === '初級〜中級'
                          ? 'bg-green-100 text-green-700'
                          : challenge.difficulty === '中級' || challenge.difficulty === '中級〜上級'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {challenge.difficulty}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-2">{challenge.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{challenge.description}</p>
                    
                    <div className="mb-3">
                      <p className="text-xs font-semibold text-gray-700 mb-2">農家の困りごと:</p>
                      <ul className="space-y-1">
                        {challenge.painPoints.slice(0, 2).map((pain, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                            <span className="text-red-500 mt-0.5">●</span>
                            <span>{pain}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="bg-white rounded-lg p-3 border border-emerald-200 mb-3">
                      <p className="text-xs text-gray-600 mb-1">解決アプローチ例</p>
                      <p className="text-sm font-semibold text-emerald-700">{challenge.possibleSolution}</p>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">初期投資: {challenge.estimatedCost}</span>
                      <ChevronRight className="w-4 h-4 text-emerald-500" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Challenge Detail Modal */}
            {selectedChallenge && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedChallenge(null)}>
                <div className="bg-white rounded-2xl max-w-3xl w-full p-8 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-700">
                        {selectedChallenge.category}
                      </span>
                      <h2 className="text-2xl font-bold text-gray-800 mt-2">{selectedChallenge.title}</h2>
                    </div>
                    <button onClick={() => setSelectedChallenge(null)} className="text-gray-400 hover:text-gray-600 text-3xl leading-none">×</button>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-red-500" />
                        課題の詳細
                      </h3>
                      <p className="text-gray-700 bg-gray-50 p-4 rounded-lg">{selectedChallenge.description}</p>
                    </div>
                    
                    <div>
                      <h3 className="font-bold text-gray-800 mb-3">農家の具体的な困りごと</h3>
                      <ul className="space-y-2">
                        {selectedChallenge.painPoints.map((pain, i) => (
                          <li key={i} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border-l-4 border-red-400">
                            <span className="text-red-500 font-bold">●</span>
                            <span className="text-gray-700">{pain}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                        <Lightbulb className="w-5 h-5 text-yellow-500" />
                        解決アプローチの例
                      </h3>
                      <div className="bg-emerald-50 p-4 rounded-lg border-2 border-emerald-300">
                        <p className="text-emerald-800 font-semibold text-lg">{selectedChallenge.possibleSolution}</p>
                        <p className="text-sm text-gray-600 mt-2">
                          ※これはあくまで一例。実際はパートナー農家の環境に合わせてカスタマイズします
                        </p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-xs text-gray-600 mb-1">難易度</p>
                        <p className="text-lg font-bold text-gray-800">{selectedChallenge.difficulty}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-xs text-gray-600 mb-1">初期投資目安</p>
                        <p className="text-lg font-bold text-gray-800">{selectedChallenge.estimatedCost}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-xs text-gray-600 mb-1">期待効果（ROI）</p>
                        <p className="text-sm font-bold text-emerald-600">{selectedChallenge.roi}</p>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-5 rounded-lg border-l-4 border-amber-500">
                      <h3 className="font-bold text-amber-900 mb-2 flex items-center gap-2">
                        ✨ 実際の成功事例
                      </h3>
                      <p className="text-amber-900">{selectedChallenge.successCase}</p>
                    </div>
                    
                    <div className="bg-blue-50 p-5 rounded-lg border-2 border-blue-200">
                      <h3 className="font-bold text-blue-900 mb-2">💡 次のステップ</h3>
                      <ol className="space-y-2 text-sm text-blue-900">
                        <li className="flex items-start gap-2">
                          <span className="font-bold">1.</span>
                          <span>この課題を持つ農家を見つける（JA、知人紹介、農業イベント等）</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold">2.</span>
                          <span>実際に農家の現場を見せてもらい、課題の深さを確認</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-bold">3.</span>
                          <span>「一緒に解決しましょう」と提案し、パートナーシップを結ぶ</span>
                        </li>
                      </ol>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-emerald-200 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">
              工大生のための農業起業プラットフォーム
            </p>
            <p className="text-xs text-gray-500">
              農家と作り、農家に売る。1対1の共創から始まる起業モデル。
            </p>
          </div>
        </div>
      </footer>
      <ChatBot />
    </div>
  );
};

export default App;