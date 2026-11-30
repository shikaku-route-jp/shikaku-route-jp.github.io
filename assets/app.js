(() => {
"use strict";
const EXAM_SCHEDULES=window.EXAM_SCHEDULES||{};
const CATEGORY_LABELS={law:"法律・不動産",finance:"会計・金融・経営",it:"IT・データ",global:"語学・国際・観光",health:"医療・福祉・健康",creative:"事務・クリエイティブ",technical:"技術・現場"};
const SEARCH_ALIASES={"知的財産管理技能検定2級":"知財2級","日商簿記1級":"簿記1級","ビジネス会計検定2級":"ビジネス会計2級","証券外務員一種":"外務員一種","DCプランナー1級":"DC1級","データベーススペシャリスト":"DB デスペ","ITストラテジスト":"ST","プロジェクトマネージャ":"PM","システムアーキテクト":"SA","エンベデッドシステムスペシャリスト":"ES","ITサービスマネージャ":"SM","システム監査技術者":"AU","LinuCレベル1":"Linux リナック","Python 3 エンジニア認定データ分析試験":"Python データ分析","AWS Certified Solutions Architect - Associate":"AWS SAA Solutions Architect","Microsoft Certified: Azure Fundamentals":"Azure AZ-900","統計検定準1級":"統計準1級","貿易実務検定B級":"貿易B級","中国語検定2級":"中検2級","HSK5級":"HSK 5","福祉住環境コーディネーター検定試験2級":"福祉住環境2級","メンタルヘルス・マネジメント検定III種":"メンタルヘルス3種 III種","MOS Word 365":"MOS Word ワード","MOS PowerPoint 365":"MOS PowerPoint パワポ","Excel VBA ベーシック":"VBA ベーシック","日商PC検定1級":"日商PC1級","第三種冷凍機械責任者":"三冷 冷凍3種","エネルギー管理士":"エネ管","ビジネス実務法務検定2級":"ビジ法2級","FP1級":"1級FP技能士","ネットワークスペシャリスト":"NW ネスペ","総合旅行業務取扱管理者":"総合旅行 旅行業務取扱管理者","消防設備士 甲種第4類":"消防設備士甲4 甲4","ウェブデザイン技能検定2級":"ウェブデザイン2級","宅地建物取引士":"宅建","社会保険労務士":"社労士","中小企業診断士":"診断士","危険物取扱者 乙種第4類":"乙4 危険物乙4","第三種電気主任技術者":"電験三種","第二種電気工事士":"二種電工 電工二種","第一種電気工事士":"一種電工 電工一種","実用英語技能検定2級":"英検2級","実用英語技能検定準1級":"英検準1級","情報セキュリティマネジメント":"SG","基本情報技術者":"FE","応用情報技術者":"AP"};
const q=(name,category,level,months,utility,tags,goals,strengths,work,entry,next,desc,national)=>({name,category,level,months,utility,tags,goals,strengths,work,entry,next,desc,national});
const QUALIFICATIONS=[
q("ビジネス実務法務検定3級","law",1,2,"高",["rules","office"],["job","career","daily"],["rules","memory"],["desk","team"],null,"宅地建物取引士","契約・取引の基礎を学び、幅広い職種で法務感覚を生かしやすい検定です。",false),
q("宅地建物取引士","law",3,6,"非常に高い",["realestate","rules"],["job","career","independence","income"],["rules","memory"],["desk","people"],"ビジネス実務法務検定3級","行政書士","不動産業界で評価されやすく、法律系資格への入口にもなる国家資格です。",true),
q("行政書士","law",4,12,"高",["rules","independence"],["career","independence","side","income"],["rules","memory"],["desk","solo"],"宅地建物取引士","司法書士","許認可・契約・相続などの法律知識を生かし、独立も視野に入る国家資格です。",true),
q("社会保険労務士","law",5,14,"非常に高い",["labor","rules"],["career","independence","income","stability"],["rules","memory","communication"],["desk","people"],"第一種衛生管理者","中小企業診断士","労務・社会保険の専門家として、人事部門や独立業務で専門性を発揮できます。",true),
q("司法書士","law",5,24,"非常に高い",["rules","realestate","independence"],["independence","income","stability"],["rules","memory"],["desk","solo"],"行政書士","中小企業診断士","登記を中心とする高度な法律専門資格で、長期学習に取り組める人向けです。",true),
q("賃貸不動産経営管理士","law",2,4,"高",["realestate","people"],["job","career","stability"],["rules","communication"],["desk","people"],"ビジネス実務法務検定3級","宅地建物取引士","賃貸住宅管理の知識を証明し、不動産管理業務との相性が良い国家資格です。",true),
q("管理業務主任者","law",3,7,"高",["realestate","rules"],["job","career","stability"],["rules","memory"],["desk","people"],"宅地建物取引士","マンション管理士","マンション管理会社で重要な専門知識を身につけられる国家資格です。",true),
q("マンション管理士","law",4,10,"高",["realestate","consulting"],["career","independence","side"],["rules","communication"],["desk","people"],"管理業務主任者","行政書士","マンション管理組合への助言に必要な法律・設備知識を扱う国家資格です。",true),
q("知的財産管理技能検定3級","law",2,3,"高",["rules","creative"],["job","career","side"],["rules","memory"],["desk","team"],"ビジネス実務法務検定3級","知的財産管理技能検定2級","著作権・商標・特許など、企業活動やコンテンツ制作に関わる知財の基礎資格です。",true),
q("貸金業務取扱主任者","law",3,6,"高",["finance","rules"],["job","career","stability"],["rules","numbers"],["desk","people"],"FP3級","FP2級","貸金業務の法令・実務知識を証明し、金融分野で専門性を高められる国家資格です。",true),
q("日商簿記3級","finance",1,2,"非常に高い",["accounting","office"],["job","career","side","daily"],["numbers","logical"],["desk","solo"],null,"日商簿記2級","会社のお金の流れを理解する定番資格で、会計・経営分野の入口に向きます。",false),
q("日商簿記2級","finance",3,5,"非常に高い",["accounting","analysis"],["job","career","income"],["numbers","logical"],["desk","solo"],"日商簿記3級","税理士","企業会計の実務力を示し、経理・財務職への就職や転職に生かしやすい資格です。",false),
q("FP3級","finance",1,2,"高",["money","daily"],["daily","job","side"],["numbers","communication"],["desk","people"],null,"FP2級","税金・保険・年金・資産形成など、生活と仕事の両方で使える基礎資格です。",true),
q("FP2級","finance",3,5,"非常に高い",["money","consulting"],["job","career","side","independence"],["numbers","communication"],["desk","people"],"FP3級","中小企業診断士","金融・保険・不動産分野で、顧客への提案力を高めやすい国家検定です。",true),
q("ビジネス会計検定3級","finance",2,3,"高",["accounting","analysis"],["job","career","daily"],["numbers","logical"],["desk","team"],"日商簿記3級","日商簿記2級","財務諸表を読む力に重点があり、企業分析や投資判断の基礎に向きます。",false),
q("中小企業診断士","finance",5,16,"非常に高い",["management","consulting","analysis"],["career","independence","income"],["numbers","logical","communication"],["desk","people"],"日商簿記2級","社会保険労務士","経営全般を横断的に学ぶ国家資格で、企業内活用と独立の両方を狙えます。",true),
q("税理士","finance",5,30,"非常に高い",["accounting","rules","independence"],["career","independence","income","stability"],["numbers","rules","memory"],["desk","solo"],"日商簿記2級","中小企業診断士","税務の専門家を目指す長期型資格で、科目合格を積み上げて挑戦できます。",true),
q("公認会計士","finance",5,30,"非常に高い",["accounting","analysis"],["career","income","stability"],["numbers","logical","memory"],["desk","team"],"日商簿記2級","中小企業診断士","監査・会計の高度専門職につながる難関国家資格です。",true),
q("証券外務員二種","finance",2,3,"高",["money","sales"],["job","career","stability"],["numbers","memory","communication"],["desk","people"],"FP3級","FP2級","金融商品の販売・勧誘に必要となる知識を扱い、金融業界志望と相性があります。",false),
q("DCプランナー2級","finance",3,5,"高",["money","labor"],["job","career","side"],["numbers","rules","communication"],["desk","people"],"FP3級","FP2級","年金・退職給付・資産運用の知識を体系化し、人事・金融分野で活用できます。",false),
q("ITパスポート","it",1,2,"非常に高い",["digital","business"],["job","career","daily"],["logical","memory"],["desk","team"],null,"基本情報技術者","ITを利用する全職種向けの国家試験で、デジタル分野の最初の一歩に適しています。",true),
q("情報セキュリティマネジメント","it",2,3,"高",["security","digital"],["job","career","stability"],["logical","rules"],["desk","team"],"ITパスポート","応用情報技術者","情報セキュリティを管理・運用するための基礎力を証明できる国家試験です。",true),
q("基本情報技術者","it",3,6,"非常に高い",["programming","digital","logical"],["job","career","income"],["logical","numbers"],["desk","solo"],"ITパスポート","応用情報技術者","プログラミングとIT基礎を体系的に学び、IT職への入口になりやすい国家試験です。",true),
q("応用情報技術者","it",4,9,"非常に高い",["digital","management","security"],["career","income","stability"],["logical","rules","numbers"],["desk","team"],"基本情報技術者","情報処理安全確保支援士","技術からマネジメントまで幅広く扱い、IT実務経験者の専門性向上に向きます。",true),
q("情報処理安全確保支援士","it",5,14,"非常に高い",["security","digital","rules"],["career","income","stability"],["logical","rules"],["desk","team"],"応用情報技術者","中小企業診断士","サイバーセキュリティの高度専門資格で、継続的な学習が得意な人向けです。",true),
q("G検定","it",2,2,"高",["ai","digital","business"],["job","career","daily"],["logical","memory"],["desk","team"],"ITパスポート","データサイエンティスト検定 リテラシーレベル","AI・ディープラーニングの基礎と活用判断を学び、非エンジニアにも取り組みやすい検定です。",false),
q("データサイエンティスト検定 リテラシーレベル","it",2,3,"高",["data","ai","analysis"],["job","career","income"],["numbers","logical"],["desk","team"],"G検定","統計検定2級","データサイエンス・データエンジニアリング・ビジネス力の基礎を横断します。",false),
q("統計検定3級","it",1,2,"高",["data","analysis"],["job","career","daily"],["numbers","logical"],["desk","solo"],null,"統計検定2級","データを読み解く基礎力を身につけ、分析系資格への入口になります。",false),
q("統計検定2級","it",4,7,"非常に高い",["data","analysis","math"],["career","income"],["numbers","logical"],["desk","solo"],"統計検定3級","データサイエンティスト検定 リテラシーレベル","大学基礎レベルの統計学を扱い、分析・研究・データ職で評価されやすい検定です。",false),
q("Python 3 エンジニア認定基礎試験","it",2,3,"高",["programming","digital"],["job","career","side"],["logical","operation"],["desk","solo"],"ITパスポート","基本情報技術者","Pythonの文法と基礎知識を確認し、プログラミング学習の目標にしやすい試験です。",false),
q("AWS Certified Cloud Practitioner","it",2,3,"高",["cloud","digital"],["job","career","income"],["logical","memory"],["desk","team"],"ITパスポート","基本情報技術者","クラウドの基本概念・料金・セキュリティを学び、AWS学習の入口になります。",false),
q("CCNA","it",3,6,"非常に高い",["network","digital"],["job","career","income"],["logical","operation"],["desk","field"],"ITパスポート","応用情報技術者","ネットワークの設計・運用に必要な基礎を体系的に学べるベンダー資格です。",false),
q("TOEIC L&R","global",2,4,"非常に高い",["english","global"],["job","career","income"],["language","memory"],["desk","people"],null,"実用英語技能検定準1級","英語力をスコアで示せるため、就職・転職・社内評価で幅広く使われます。",false),
q("実用英語技能検定2級","global",2,5,"高",["english","global"],["job","career","daily"],["language","memory"],["desk","people"],null,"実用英語技能検定準1級","高校卒業程度の英語力を測り、4技能をバランス良く伸ばせる資格です。",false),
q("実用英語技能検定準1級","global",4,10,"非常に高い",["english","global"],["career","income","stability"],["language","memory","communication"],["desk","people"],"実用英語技能検定2級","全国通訳案内士","実践的で高い英語力を証明し、国際業務や教育分野への発展につながります。",false),
q("中国語検定3級","global",2,5,"高",["chinese","global"],["job","career","daily"],["language","memory"],["desk","people"],null,"HSK4級","中国語の基礎文法・語彙・リスニングを学び、継続学習の目標にできます。",false),
q("HSK4級","global",3,7,"高",["chinese","global"],["job","career","income"],["language","memory"],["desk","people"],"中国語検定3級","貿易実務検定C級","中国語で幅広い話題を扱う力を測り、海外業務への足がかりになります。",false),
q("貿易実務検定C級","global",2,3,"高",["trade","global","office"],["job","career"],["rules","language"],["desk","team"],"TOEIC L&R","通関士","貿易書類・取引・決済などの基礎を学び、商社や国際物流の仕事と相性があります。",false),
q("国内旅行業務取扱管理者","global",3,6,"高",["travel","rules","people"],["job","career","side"],["memory","communication"],["desk","people"],"TOEIC L&R","全国通訳案内士","国内旅行業務の管理に必要な法令・実務・地理を扱う国家資格です。",true),
q("全国通訳案内士","global",5,15,"高",["english","travel","people"],["career","independence","side"],["language","communication","memory"],["people","field"],"実用英語技能検定準1級","行政書士","語学力と日本文化・地理の知識を生かし、訪日客を案内する国家資格です。",true),
q("登録販売者","health",3,6,"非常に高い",["medicine","people"],["job","career","stability"],["memory","communication"],["people","field"],"調剤薬局事務","第一種衛生管理者","一般用医薬品の販売に必要な知識を扱い、ドラッグストアなどで活用しやすい資格です。",false),
q("医療事務","health",1,3,"高",["medicaloffice","office","people"],["job","stability","daily"],["memory","operation"],["desk","people"],null,"調剤薬局事務","医療機関の受付・会計・レセプト業務の基礎を学ぶ民間資格群です。",false),
q("調剤薬局事務","health",1,2,"高",["medicaloffice","office","medicine"],["job","stability","daily"],["memory","operation"],["desk","people"],"医療事務","登録販売者","調剤報酬や薬局受付の基礎を学び、医療事務から分野を絞りたい人に向きます。",false),
q("介護職員初任者研修","health",1,2,"非常に高い",["care","people","field"],["job","stability","daily"],["communication","hands"],["people","field"],null,"介護福祉士実務者研修","介護の基本知識と技術を学び、介護職の入口として実務に直結しやすい研修です。",false),
q("介護福祉士実務者研修","health",2,6,"非常に高い",["care","people","field"],["job","career","stability"],["communication","hands"],["people","field"],"介護職員初任者研修","介護福祉士","より実践的な介護技術を学び、介護福祉士へのステップになります。",false),
q("介護福祉士","health",4,12,"非常に高い",["care","people","field"],["career","stability","income"],["communication","hands","memory"],["people","field"],"介護福祉士実務者研修","ケアマネジャー","介護分野の専門性を示す国家資格で、現場の中核人材を目指せます。",true),
q("ケアマネジャー","health",5,12,"非常に高い",["care","consulting","people"],["career","stability","income"],["communication","rules"],["desk","people"],"介護福祉士","社会保険労務士","介護サービス計画の作成・調整を担う専門職で、実務経験を生かす発展資格です。",false),
q("メンタルヘルス・マネジメント検定II種","health",2,3,"高",["mental","labor","people"],["job","career","daily"],["communication","memory"],["desk","people"],null,"第一種衛生管理者","職場のメンタルヘルス対策を学び、管理職・人事・チーム運営に役立ちます。",false),
q("第一種衛生管理者","health",3,5,"非常に高い",["labor","health","rules"],["job","career","stability"],["rules","memory"],["desk","field"],"メンタルヘルス・マネジメント検定II種","社会保険労務士","職場の安全衛生管理に関する国家資格で、一定規模以上の事業場で需要があります。",true),
q("MOS Excel Associate","creative",1,2,"非常に高い",["office","digital","operation"],["job","career","daily"],["operation","logical"],["desk","team"],null,"MOS Excel Expert","Excelの基本操作を客観的に示し、事務職や学生の就職準備に取り組みやすい資格です。",false),
q("MOS Excel Expert","creative",2,3,"非常に高い",["office","digital","operation"],["job","career","income"],["operation","logical"],["desk","team"],"MOS Excel Associate","日商PC検定2級","高度な関数・データ分析・ブック管理など、Excel実務力の向上につながります。",false),
q("日商PC検定3級","creative",1,2,"高",["office","digital"],["job","career","daily"],["operation","communication"],["desk","team"],null,"日商PC検定2級","文書作成・データ活用・プレゼン資料作成など、実務型のPCスキルを測ります。",false),
q("日商PC検定2級","creative",3,5,"高",["office","digital","business"],["job","career","income"],["operation","logical"],["desk","team"],"日商PC検定3級","ITパスポート","企業実務を想定した文書・データ・プレゼン活用力を高い水準で証明します。",false),
q("秘書技能検定2級","creative",1,2,"高",["office","people","manners"],["job","career","daily"],["communication","memory"],["desk","people"],null,"ビジネス実務法務検定3級","ビジネスマナー・敬語・来客応対を学び、幅広い職種の就職準備に向きます。",false),
q("色彩検定2級","creative",2,4,"高",["creative","design"],["job","career","side","daily"],["creative","memory"],["desk","solo"],null,"ウェブデザイン技能検定3級","配色理論を体系的に学び、デザイン・販売・企画・ファッション分野で活用できます。",false),
q("ウェブデザイン技能検定3級","creative",2,4,"高",["creative","digital","web"],["job","career","side"],["creative","operation","logical"],["desk","solo"],"色彩検定2級","ITパスポート","Web制作の基礎知識と技能を扱う国家検定で、副業や制作職への入口になります。",true),
q("危険物取扱者 乙種第4類","technical",2,3,"非常に高い",["technical","field","rules"],["job","career","stability"],["memory","hands"],["field","solo"],null,"第二種電気工事士","ガソリン・灯油などの危険物を扱う現場で活用され、設備・製造分野と相性があります。",true),
q("第二種電気工事士","technical",3,6,"非常に高い",["technical","field","hands"],["job","career","side","independence"],["hands","logical"],["field","solo"],"危険物取扱者 乙種第4類","第一種電気工事士","住宅や小規模施設の電気工事に必要となる国家資格で、実務性が高い資格です。",true),
q("第一種電気工事士","technical",4,12,"非常に高い",["technical","field","hands"],["career","income","independence"],["hands","logical"],["field","team"],"第二種電気工事士","第三種電気主任技術者","より大規模な電気工事を扱うための発展資格で、実務経験を積む人に向きます。",true),
q("二級ボイラー技士","technical",2,4,"高",["technical","field","rules"],["job","career","stability"],["memory","hands"],["field","solo"],"危険物取扱者 乙種第4類","第一種衛生管理者","建物・工場設備の運転管理に関わる国家資格で、設備管理職と相性があります。",true),
q("消防設備士 乙種第6類","technical",3,5,"高",["technical","field","safety"],["job","career","side"],["memory","hands"],["field","solo"],"危険物取扱者 乙種第4類","第二種電気工事士","消火器の整備・点検に関わる国家資格で、設備管理の資格セットに加えやすい資格です。",true),
q("第三種電気主任技術者","technical",5,18,"非常に高い",["technical","math","field"],["career","income","stability"],["numbers","logical","memory"],["field","solo"],"第二種電気工事士","第一種電気工事士","電気設備の保安監督を担う難関国家資格で、設備・エネルギー分野で高い専門性を示せます。",true),
q("2級建築施工管理技士補","technical",3,7,"非常に高い",["construction","field","management"],["job","career","income"],["rules","communication","logical"],["field","team"],"CAD利用技術者試験2級","第二種電気工事士","建築工事の工程・品質・安全管理を学び、施工管理職への入口になります。",true),
q("CAD利用技術者試験2級","technical",2,4,"高",["technical","design","digital"],["job","career","side"],["operation","logical","creative"],["desk","team"],null,"2級建築施工管理技士補","CADの基礎知識と図面理解を示し、設計・製造・建築分野への入口に向きます。",false),
q("ビジネス実務法務検定2級","law",3,4,"高",["rules","office","business"],["job","career","stability"],["rules","memory"],["desk","team"],"ビジネス実務法務検定3級","宅地建物取引士","契約や取引に関する法律知識を一段深く学び、企業実務で法務感覚を高めたい人に向く検定です。",false),
q("FP1級","finance",5,12,"非常に高い",["money","consulting","finance"],["career","independence","income"],["numbers","communication","rules"],["desk","people"],"FP2級","中小企業診断士","家計・資産設計の高度な知識を扱う上位級で、受検資格の確認が必要な場合があります。",true),
q("ネットワークスペシャリスト","it",5,12,"非常に高い",["network","digital","security"],["career","income","stability"],["logical","operation","rules"],["desk","team"],"応用情報技術者","情報処理安全確保支援士","ネットワークの設計・構築・運用を高度に扱う情報処理技術者試験の専門区分です。",true),
q("総合旅行業務取扱管理者","global",4,8,"非常に高い",["travel","rules","global"],["job","career","stability"],["memory","communication","rules"],["desk","people"],"国内旅行業務取扱管理者","全国通訳案内士","国内と海外の旅行業務を幅広く扱い、旅行業界で専門性を高めたい人向けの国家資格です。",true),
q("通関士","global",4,10,"非常に高い",["trade","global","rules"],["job","career","stability"],["rules","memory","language"],["desk","team"],"貿易実務検定C級",null,"輸出入の通関手続や関税法令を扱う国家資格で、貿易・物流分野の専門職を目指す人に向きます。",true),
q("第二種衛生管理者","health",2,3,"高",["labor","health","rules"],["job","career","stability"],["rules","memory"],["desk","field"],"メンタルヘルス・マネジメント検定II種","第一種衛生管理者","一定の業種における職場の安全衛生管理に関する基礎的な国家資格です。",true),
q("ウェブデザイン技能検定2級","creative",3,6,"高",["creative","digital","web"],["job","career","side"],["creative","operation","logical"],["desk","solo"],"ウェブデザイン技能検定3級",null,"Web制作の知識と技能を一段深く扱い、制作実務の基礎力を高めたい人に向く国家検定です。",true),
q("消防設備士 甲種第4類","technical",4,8,"非常に高い",["technical","field","safety"],["job","career","side"],["memory","hands","rules"],["field","solo"],"消防設備士 乙種第6類","第二種電気工事士","自動火災報知設備などの工事・整備・点検に関わる専門性の高い国家資格です。",true),
q("知的財産管理技能検定2級","law",3,5,"高",["rules","creative","business"],["job","career","side"],["rules","memory","communication"],["desk","team"],"知的財産管理技能検定3級","ビジネス実務法務検定2級","著作権・商標・特許などの知的財産を、企業実務で扱うための知識を一段深く学べる国家検定です。",true),
q("日商簿記1級","finance",5,16,"非常に高い",["accounting","analysis","management"],["career","income","stability"],["numbers","logical","memory"],["desk","solo"],"日商簿記2級","税理士","商業簿記・会計学・工業簿記・原価計算を高度に学び、会計分野の専門性を深める上位資格です。",false),
q("ビジネス会計検定2級","finance",3,5,"高",["accounting","analysis","business"],["job","career","income"],["numbers","logical"],["desk","team"],"ビジネス会計検定3級","日商簿記2級","財務諸表を読み、企業の収益性や安全性を分析する力を深めたい人に向く検定です。",false),
q("証券外務員一種","finance",3,4,"非常に高い",["money","sales","rules"],["job","career","stability"],["numbers","memory","communication"],["desk","people"],"証券外務員二種","FP2級","金融商品取引に関する幅広い知識を扱い、金融機関などで専門性を高めたい人に向く資格です。",false),
q("DCプランナー1級","finance",4,8,"高",["money","labor","consulting"],["career","income","stability"],["numbers","rules","communication"],["desk","people"],"DCプランナー2級","FP1級","年金・退職給付・資産形成の知識をより深く扱い、人事・金融分野での専門性向上に向く資格です。",false),
q("データベーススペシャリスト","it",5,12,"非常に高い",["data","digital","database"],["career","income","stability"],["logical","numbers"],["desk","team"],"応用情報技術者",null,"データベースの設計・運用・性能管理を高度に扱う情報処理技術者試験の専門区分です。",true),
q("ITストラテジスト","it",5,14,"非常に高い",["digital","management","business"],["career","income","stability"],["logical","communication","rules"],["desk","people"],"応用情報技術者",null,"経営戦略とITを結びつけ、事業やシステムの方向性を考える高度な情報処理技術者試験です。",true),
q("プロジェクトマネージャ","it",5,14,"非常に高い",["digital","management","people"],["career","income","stability"],["logical","communication","rules"],["desk","team"],"応用情報技術者",null,"ITプロジェクトの計画・管理・リスク対応を高度に扱う情報処理技術者試験です。",true),
q("システムアーキテクト","it",5,14,"非常に高い",["digital","design","business"],["career","income","stability"],["logical","communication"],["desk","team"],"応用情報技術者",null,"業務要件をもとに情報システムの構造や設計を考える高度な情報処理技術者試験です。",true),
q("エンベデッドシステムスペシャリスト","it",5,14,"非常に高い",["programming","digital","technical"],["career","income","stability"],["logical","operation"],["desk","team"],"応用情報技術者",null,"組込みシステムやIoT機器の設計・開発に必要な高度知識を扱う情報処理技術者試験です。",true),
q("ITサービスマネージャ","it",5,14,"非常に高い",["digital","management","service"],["career","income","stability"],["logical","communication","rules"],["desk","team"],"応用情報技術者",null,"ITサービスの安定運用・改善・品質管理を高度に扱う情報処理技術者試験です。",true),
q("システム監査技術者","it",5,14,"非常に高い",["digital","audit","rules"],["career","income","stability"],["rules","logical","communication"],["desk","team"],"応用情報技術者",null,"情報システムの統制やリスクを独立した立場から評価する高度な情報処理技術者試験です。",true),
q("LinuCレベル1","it",3,4,"高",["linux","digital","server"],["job","career","income"],["logical","operation"],["desk","solo"],"ITパスポート","CCNA","Linuxサーバーの基本操作や運用管理を体系的に学び、インフラ分野への入口にしやすい認定資格です。",false),
q("Python 3 エンジニア認定データ分析試験","it",3,4,"高",["programming","data","analysis"],["job","career","side"],["numbers","logical","operation"],["desk","solo"],"Python 3 エンジニア認定基礎試験","統計検定2級","Pythonを使ったデータ分析の基礎、主要ライブラリ、統計的な考え方を学ぶ認定試験です。",false),
q("AWS Certified Solutions Architect - Associate","it",4,6,"非常に高い",["cloud","digital","architecture"],["job","career","income"],["logical","operation"],["desk","team"],"AWS Certified Cloud Practitioner","応用情報技術者","AWS上で安全で可用性のあるシステムを設計する考え方を学ぶクラウド認定資格です。",false),
q("Microsoft Certified: Azure Fundamentals","it",2,3,"高",["cloud","digital","business"],["job","career","daily"],["logical","memory"],["desk","team"],"ITパスポート",null,"Microsoft Azureのクラウド概念・主要サービス・管理の基礎を学ぶ入門向け認定資格です。",false),
q("統計検定準1級","it",5,12,"非常に高い",["data","analysis","math"],["career","income"],["numbers","logical"],["desk","solo"],"統計検定2級","データサイエンティスト検定 リテラシーレベル","統計学の理論と応用を高度に扱い、分析・研究分野で専門性を深めたい人向けの検定です。",false),
q("貿易実務検定B級","global",3,5,"高",["trade","global","office"],["job","career","income"],["rules","language","communication"],["desk","team"],"貿易実務検定C級","通関士","貿易実務・貿易英語・マーケティングを一段深く学び、国際取引の実務力を高めたい人向けです。",false),
q("中国語検定2級","global",4,9,"高",["chinese","global"],["job","career","income"],["language","memory","communication"],["desk","people"],"中国語検定3級","HSK5級","中国語の読解・聴解・文法をより高い水準で学び、仕事で使える語学力を伸ばしたい人向けです。",false),
q("HSK5級","global",4,9,"高",["chinese","global"],["job","career","income"],["language","memory","communication"],["desk","people"],"HSK4級","中国語検定2級","中国語で幅広い話題を理解し表現する力を測り、国際業務や留学の目標にしやすい試験です。",false),
q("福祉住環境コーディネーター検定試験2級","health",3,5,"高",["care","housing","people"],["job","career","daily"],["communication","rules"],["desk","people"],"介護職員初任者研修","介護福祉士","高齢者や障害者の住環境を、医療・福祉・建築の視点から考える知識を学ぶ検定です。",false),
q("メンタルヘルス・マネジメント検定III種","health",1,2,"高",["mental","labor","daily"],["job","daily","stability"],["memory","communication"],["desk","people"],null,"メンタルヘルス・マネジメント検定II種","働く人自身のストレスやメンタルヘルス対策の基礎を学び、セルフケアに役立てやすい検定です。",false),
q("MOS Word 365","creative",1,2,"非常に高い",["office","digital","operation"],["job","career","daily"],["operation","communication"],["desk","team"],null,"MOS Excel Associate","Wordの文書作成・表・参考資料などの基本操作を実技で確認し、事務スキルを示しやすい試験です。",false),
q("MOS PowerPoint 365","creative",1,2,"高",["office","digital","presentation"],["job","career","daily"],["operation","creative","communication"],["desk","team"],null,"MOS Excel Associate","プレゼンテーションの作成・編集・スライドショー設定など、PowerPointの実務操作を確認する試験です。",false),
q("Excel VBA ベーシック","creative",3,4,"高",["office","digital","programming"],["job","career","side"],["logical","operation"],["desk","solo"],"MOS Excel Expert",null,"Excel VBAの基本文法やマクロ作成を学び、定型作業の自動化へ進みたい人に向く認定試験です。",false),
q("日商PC検定1級","creative",4,8,"高",["office","digital","business"],["career","income","stability"],["operation","logical","communication"],["desk","team"],"日商PC検定2級",null,"文書作成・データ活用・プレゼン資料作成を企業実務の高い水準で扱う日商の上位検定です。",false),
q("第三種冷凍機械責任者","technical",3,6,"非常に高い",["technical","field","rules"],["job","career","stability"],["memory","hands","rules"],["field","solo"],"二級ボイラー技士","エネルギー管理士","冷凍設備の保安管理に必要な法令と保安管理技術を扱う高圧ガス製造保安責任者の国家資格です。",true),
q("エネルギー管理士","technical",5,14,"非常に高い",["technical","energy","math"],["career","income","stability"],["numbers","logical","rules"],["field","team"],"第三種電気主任技術者",null,"工場や事業場の省エネルギー管理に関する高度な知識を扱う国家資格です。",true)
];
const QUESTIONS=[
{key:"interests",max:2,title:"興味がある分野は？",help:"特に気になるものを最大2つ選んでください。",options:[["law","法律・不動産","ルール、契約、権利、不動産"],["finance","会計・金融・経営","お金、企業、経営、資産"],["it","IT・データ","プログラミング、AI、分析"],["global","語学・国際・観光","英語、中国語、海外、旅行"],["health","医療・福祉・健康","人の生活、薬、介護、職場環境"],["creative","事務・クリエイティブ","PC、デザイン、Web、接遇"],["technical","技術・現場","電気、設備、建築、ものづくり"]]},
{key:"goal",max:1,title:"資格を取る一番の目的は？",help:"今いちばん優先したい目的を選んでください。",options:[["job","就職・転職","応募できる仕事や強みを増やしたい"],["career","昇進・専門性","今の仕事で評価や専門性を高めたい"],["independence","独立・開業","将来は自分で仕事を受けたい"],["side","副業","本業以外の収入や経験を作りたい"],["stability","安定性","長く需要がある分野で働きたい"],["daily","生活・教養","日常生活や自己成長に役立てたい"]]},
{key:"strength",max:1,title:"得意に近いものは？",help:"現在の能力ではなく、苦になりにくい作業で選んでください。",options:[["rules","文章・ルールを整理する","法律、制度、手順を正確に読む"],["numbers","数字を扱う","計算、収支、表やデータを見る"],["logical","論理的に考える","原因を分解し、順序立てて解く"],["communication","人に説明する","話を聞き、分かりやすく伝える"],["operation","PCを操作する","ソフトやツールを使って形にする"],["creative","アイデアを形にする","見せ方、文章、デザインを考える"],["hands","手を動かす","機器、道具、現場作業に抵抗がない"],["memory","知識を覚える","用語や仕組みを反復して定着させる"]]},
{key:"work",max:1,title:"理想の働き方は？",help:"資格取得後に近づきたい働き方を選んでください。",options:[["desk","デスクワーク中心","落ち着いて集中する時間が多い"],["people","人と接する仕事","相談、販売、支援、説明が多い"],["field","現場で動く仕事","設備、建築、介護など実作業が多い"],["solo","一人で専門性を発揮","自分の裁量で集中して進めたい"],["team","チームで進める仕事","周囲と連携して成果を出したい"]]},
{key:"study",max:1,title:"1日に確保できる勉強時間は？",help:"平日を基準に、無理なく続けられる時間で選んでください。",options:[[1,"30分未満","まずは短時間から始めたい"],[2,"30分〜1時間","通学・通勤や空き時間を使える"],[3,"1〜2時間","毎日まとまった時間を作れる"],[4,"2時間以上","難関資格も視野に入れられる"]]},
{key:"period",max:1,title:"いつまでに成果がほしい？",help:"最初の合格またはスコア獲得までの希望です。",options:[[2,"1〜2か月","短期で達成感を得たい"],[4,"3〜4か月","学業や仕事と両立したい"],[8,"半年程度","基礎からしっかり学びたい"],[14,"1年程度","専門資格へ継続して取り組める"],[30,"期間は問わない","価値があれば長期でも挑戦したい"]]},
{key:"difficulty",max:1,title:"難易度への考え方は？",help:"合格しやすさと将来性のどちらを重視するかで選んでください。",options:[[1,"まず合格しやすい資格","成功体験を優先したい"],[2,"標準的な難易度","実用性と取りやすさを両立したい"],[3,"少し難しくても価値重視","半年〜1年の努力もできる"],[4,"難関資格にも挑戦","長期的な専門性を最優先したい"]]},
{key:"language",max:1,title:"外国語への抵抗感は？",help:"英語や中国語を使う資格との相性に反映します。",options:[[0,"できれば避けたい","日本語中心の資格がいい"],[1,"基礎からなら学べる","必要なら少しずつ伸ばしたい"],[2,"得意・好き","語学を仕事や強みにしたい"]]},
{key:"digital",max:1,title:"IT・デジタルへの関心は？",help:"プログラミング経験がなくても、興味の強さで選べます。",options:[[0,"最低限で十分","PCは事務操作ができればよい"],[1,"仕事で活用したい","業務効率化やIT知識を身につけたい"],[2,"専門分野にしたい","開発・データ・セキュリティに進みたい"]]},
{key:"priority",max:1,title:"最後に、最も重視するものは？",help:"同点に近い資格を並べ替えるために使います。",options:[["quick","短期間で取れること","すぐ履歴書や実生活に生かしたい"],["employability","求人・実務とのつながり","仕事で使えることを重視したい"],["income","収入・市場価値","将来の報酬や専門性を重視したい"],["independence","独立できること","個人で仕事につながる資格がいい"],["national","国家資格であること","公的な信頼性を重視したい"],["interest","好きな分野であること","継続しやすさを一番大切にしたい"]]}
];
const state={index:0,answers:{}};const $=id=>document.getElementById(id);const els={side:$("sideProgress"),qCount:$("qCount"),qRule:$("qRule"),fill:$("progressFill"),title:$("qTitle"),help:$("qHelp"),grid:$("answerGrid"),back:$("backBtn"),next:$("nextBtn")};
function categoryLabel(key){return CATEGORY_LABELS[key]||key}function levelText(level){return ["","入門","やさしめ","標準","難関","最難関"][level]||"標準"}function periodText(months){if(months<=2)return"1〜2か月";if(months<=4)return"3〜4か月";if(months<=8)return"半年程度";if(months<=16)return"1年前後";return"1年以上"}function dots(level){return"●".repeat(level)+"○".repeat(5-level)}
function scrollToPanel(element){element.scrollIntoView({behavior:window.matchMedia?.("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})}
function renderSide(){els.side.innerHTML=QUESTIONS.map((item,i)=>{const cls=i<state.index?"done":i===state.index?"active":"";return `<div class="side-step ${cls}"><i></i><span>${String(i+1).padStart(2,"0")} ${i<3?"方向性":i<7?"現実条件":"最終調整"}</span></div>`}).join("")}
// Finish touch/pen taps on release without waiting for a synthesized click.
// Movement/cancellation keeps scrolling safe; the following click is consumed.
function bindQuizTap(button,activate){
 let contact=null,ignorePointerClick=false;
 button.addEventListener("pointerdown",event=>{
  if(event.isPrimary===false){contact=null;return}
  ignorePointerClick=false;contact=null;
  if(button.disabled||!["touch","pen"].includes(event.pointerType)||event.button!==0)return;
  ignorePointerClick=true;
  contact={id:event.pointerId,x:event.clientX,y:event.clientY};
 });
 button.addEventListener("pointermove",event=>{
  if(contact&&event.pointerId===contact.id&&Math.hypot(event.clientX-contact.x,event.clientY-contact.y)>10)contact=null;
 });
 button.addEventListener("pointercancel",()=>{contact=null});
 button.addEventListener("contextmenu",()=>{contact=null});
 button.addEventListener("pointerup",event=>{
  const start=contact;contact=null;
  if(!start||event.pointerId!==start.id||button.disabled)return;
  if(Math.hypot(event.clientX-start.x,event.clientY-start.y)>10)return;
  const target=document.elementFromPoint(event.clientX,event.clientY);
  if(!target||!button.contains(target))return;
  activate({detail:1});
 });
 button.addEventListener("click",event=>{
  if(ignorePointerClick&&(event?.detail>0||["touch","pen"].includes(event?.pointerType))){event.preventDefault();return}
  if(!button.disabled)activate(event);
 });
}
function renderQuestion(){const question=QUESTIONS[state.index];const selected=state.answers[question.key]||[];els.qCount.textContent=`Q${state.index+1} / ${QUESTIONS.length}`;els.qRule.textContent=question.max>1?`${question.max}つまで`:"ひとつ選択";els.fill.style.width=`${((state.index+1)/QUESTIONS.length)*100}%`;$("quizProgress").setAttribute?.("aria-valuenow",String(state.index+1));$("quizProgress").setAttribute?.("aria-valuetext",`全${QUESTIONS.length}問中${state.index+1}問目`);els.title.textContent=question.title;els.help.textContent=question.help;els.grid.innerHTML="";question.options.forEach(([value,label,sub])=>{const button=document.createElement("button");button.type="button";button.className="answer"+(selected.includes(value)?" selected":"");button.answerValue=value;button.setAttribute?.("aria-pressed",String(selected.includes(value)));button.innerHTML=`${escapeHtml(label)}<small>${escapeHtml(sub)}</small>`;bindQuizTap(button,()=>selectAnswer(question,value));els.grid.appendChild(button)});els.back.disabled=state.index===0;els.next.disabled=selected.length===0;els.next.textContent=state.index===QUESTIONS.length-1?"選考メモを見る →":"次の質問 →";renderSide()}
function selectAnswer(question,value){if(state.index===0)track("diagnosis_start");let selected=state.answers[question.key]||[];if(question.max===1){selected=[value]}else if(selected.includes(value)){selected=selected.filter(v=>v!==value)}else if(selected.length<question.max){selected=[...selected,value]}else{selected=[...selected.slice(1),value]}state.answers[question.key]=selected;for(const button of els.grid.children){const active=selected.includes(button.answerValue);button.className="answer"+(active?" selected":"");button.setAttribute?.("aria-pressed",String(active))}els.next.disabled=selected.length===0}
function valueOf(key,fallback=null){const a=state.answers[key];return a&&a.length?a[0]:fallback}
function scoreQualification(item){let score=10;const interests=state.answers.interests||[];const goal=valueOf("goal");const strength=valueOf("strength");const work=valueOf("work");const maxMonths=Number(valueOf("period",8));const difficulty=Number(valueOf("difficulty",2));const language=Number(valueOf("language",1));const digital=Number(valueOf("digital",1));const priority=valueOf("priority");if(interests.includes(item.category))score+=24;else if((interests.includes("finance")&&item.tags.includes("finance"))||(interests.includes("law")&&item.tags.includes("rules"))||(interests.includes("it")&&item.tags.includes("digital"))||(interests.includes("creative")&&item.tags.includes("digital"))||(interests.includes("health")&&item.tags.includes("people"))||(interests.includes("global")&&item.tags.includes("global"))||(interests.includes("technical")&&item.tags.includes("field")))score+=7;else score-=5;if(item.goals.includes(goal))score+=13;if(item.strengths.includes(strength))score+=11;if(item.work.includes(work))score+=7;if(item.months<=maxMonths)score+=9;else score-=Math.min(16,Math.round((item.months-maxMonths)/2));const targetLevel=difficulty===1?1.5:difficulty===2?2.7:difficulty===3?3.8:4.8;score+=Math.max(-8,7-Math.abs(item.level-targetLevel)*4);const langHeavy=item.tags.some(t=>["english","chinese","global","trade"].includes(t));if(langHeavy)score+=language===2?10:language===1?2:-12;else if(language===0)score+=2;const digitalHeavy=item.tags.some(t=>["digital","programming","data","ai","cloud","network","web"].includes(t));if(digitalHeavy)score+=digital===2?10:digital===1?3:-11;if(priority==="quick")score+=item.months<=3?10:item.months>=12?-9:1;if(priority==="employability")score+=["非常に高い","高"].includes(item.utility)?7:0;if(priority==="income")score+=item.level>=4?9:item.level===3?4:-2;if(priority==="independence")score+=item.goals.includes("independence")?11:-2;if(priority==="national")score+=item.national?8:-4;if(priority==="interest"&&interests.includes(item.category))score+=6;return Math.round(score*100)/100}
function getRankings(){return QUALIFICATIONS.map(item=>({...item,score:scoreQualification(item)})).sort((a,b)=>b.score-a.score||a.months-b.months||a.name.localeCompare(b.name,"ja"))}
function qualificationByName(name){return QUALIFICATIONS.find(x=>x.name===name)}
function matchedConditions(item){
 const matches=[];
 const interests=state.answers.interests||[];
 const goal=valueOf("goal");
 const strength=valueOf("strength");
 const work=valueOf("work");
 const maxMonths=Number(valueOf("period",8));
 const difficulty=Number(valueOf("difficulty",2));
 const language=Number(valueOf("language",1));
 const digital=Number(valueOf("digital",1));
 const priority=valueOf("priority");
 const relatedInterest=(interests.includes("finance")&&item.tags.includes("finance"))||
  (interests.includes("law")&&item.tags.includes("rules"))||
  (interests.includes("it")&&item.tags.includes("digital"))||
  (interests.includes("creative")&&item.tags.includes("digital"))||
  (interests.includes("health")&&item.tags.includes("people"))||
  (interests.includes("global")&&item.tags.includes("global"))||
  (interests.includes("technical")&&item.tags.includes("field"));
 if(interests.includes(item.category))matches.push("興味の分野");
 else if(relatedInterest)matches.push("関連する分野");
 if(item.goals.includes(goal))matches.push("取得の目的");
 if(item.strengths.includes(strength))matches.push("得意に近い作業");
 if(item.work.includes(work))matches.push("希望の働き方");
 if(item.months<=maxMonths)matches.push("希望の学習期間");
 const targetLevel=difficulty===1?1.5:difficulty===2?2.7:difficulty===3?3.8:4.8;
 if(Math.abs(item.level-targetLevel)<=1.5)matches.push("希望する難易度");
 const langHeavy=item.tags.some(t=>["english","chinese","global","trade"].includes(t));
 if(langHeavy&&language===2)matches.push("語学を強みにできる");
 else if(langHeavy&&language===1)matches.push("語学を学ぶ意欲");
 const digitalHeavy=item.tags.some(t=>["digital","programming","data","ai","cloud","network","web"].includes(t));
 if(digitalHeavy&&digital>=1)matches.push("IT・デジタルへの関心");
 if(priority==="quick"&&item.months<=3)matches.push("短期間での取得を重視");
 if(priority==="employability"&&["非常に高い","高"].includes(item.utility))matches.push("求人・実務とのつながり");
 if(priority==="income"&&item.level>=3)matches.push("収入・市場価値を重視");
 if(priority==="independence"&&item.goals.includes("independence"))matches.push("独立・開業との相性");
 if(priority==="national"&&item.national)matches.push("国家資格を重視");
 if(priority==="interest"&&interests.includes(item.category))matches.push("好きな分野との一致");
 return matches;
}
function rankingGroups(ranked,limit=5){
 const cutoff=ranked[Math.min(limit-1,ranked.length-1)]?.score;
 return ranked.filter(x=>x.score>=cutoff).map((item,i)=>({...item,rank:ranked.findIndex(x=>x.score===item.score)+1,tied:ranked.filter(x=>x.score===item.score).length>1}));
}
function qualificationPage(name){return (window.QUALIFICATION_PAGES||{})[name]||null}
function studyCourseFor(name){return (window.QualificationStudyCatalog||[]).find(course=>course.qualification===name)||null}
function topTieMarkup(items){
 if(items.length<2)return "";
 return `<h3>同率1位の資格を比べる</h3><p>点数は同じです。学ぶ内容や公式の受験条件を比べてみましょう。</p><div class="tie-list">${items.map(item=>{
  const guide=qualificationPage(item.name);const source=(window.QUALIFICATION_SOURCES||{})[item.name];const course=studyCourseFor(item.name);
  const official=source?.url?`<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${source.group?"実施団体の例":"公式情報"} →</a>`:"";
  const practice=course?`<a href="${escapeHtml(course.href)}#studySetup">${escapeHtml(course.name)}の学習メニュー →</a>`:"";
  const note=course&&course.name!==item.name?'<small>特定の試験の全範囲に対応した教材ではありません。</small>':"";
  return `<article class="tie-card"><h4>${escapeHtml(item.name)}</h4><p>${escapeHtml(item.desc)}</p><div class="tie-links">${guide?`<a href="${escapeHtml(guide)}">受験・学習ガイド →</a>`:official}${practice}</div>${note}</article>`;
 }).join("")}</div><a class="tie-compare" href="#candidateComparison">候補の比較表を見る →</a>`;
}
function typeFor(item){const goal=valueOf("goal");const strength=valueOf("strength");const types={independence:"独立も視野に入る専門家候補",career:"専門性をじっくり積む人",job:"実務から着実に広げる人",side:"小さく試して育てる人",stability:"安定を丁寧に選ぶ人",daily:"暮らしに使える知識を選ぶ人"};if(item.category==="it"&&["logical","operation","numbers"].includes(strength))return"デジタルで問題をほどく人";if(item.category==="global")return"ことばを仕事につなげる人";if(item.category==="health")return"人を支えることが苦にならない人";if(item.category==="technical")return"手に職をきちんと残したい人";if(item.category==="creative")return"実務を形にするのが得意な人";return types[goal]||"専門性を探している途中の人"}
function routeFor(main){const entry=qualificationByName(main.entry)||main;const next=qualificationByName(main.next)||main;const unique=[];[entry,main,next].forEach(x=>{if(x&&!unique.some(y=>y.name===x.name))unique.push(x)});const sameCat=QUALIFICATIONS.filter(x=>x.category===main.category&&!unique.some(y=>y.name===x.name)).sort((a,b)=>Math.abs(a.level-main.level)-Math.abs(b.level-main.level));while(unique.length<3&&sameCat.length)unique.push(sameCat.shift());return unique.slice(0,3)}
function adviceFor(main){const study=Number(valueOf("study",2));const daily=["","30分未満","30分〜1時間","1〜2時間","2時間以上"][study]||"30分〜1時間";return [["確認","公式情報を確認",`${main.name}の受験資格、試験日、出題範囲を公式サイトで確認する。`],["予定","学習時間を固定",`まず2週間、1日${daily}を同じ時間帯に確保して継続できるか試す。`],["教材","教材は増やしすぎない","基本教材1冊と問題演習を軸にし、理解不足の部分だけ補助教材を使う。"]]}
function routeNarrativeFor(main,route){const entry=route[0],later=route[route.length-1];const goal=valueOf("goal");const study=Number(valueOf("study",2));const goalPhrase={job:"就職や転職で使える形にしたい",career:"今の仕事の専門性を深めたい",independence:"将来は自分で仕事を受けたい",side:"本業の外でも使える力を持ちたい",stability:"長く使える専門性を残したい",daily:"暮らしの中で知識を使いたい"}[goal]||"資格を実際に役立てたい";let first;if(entry.name!==main.name){first=`回答を見ると、${goalPhrase}という気持ちは強い一方で、いきなり${main.name}だけに絞るより、${entry.name}を挟んだ方が学習の手触りをつかみやすそうです。${entry.name}は${periodText(entry.months)}が目安なので、内容が自分に合うか確かめる小さな区切りにもなります。`;}else{first=`今回の回答では、遠回りを前提にする必要はあまりありません。${main.name}の内容が興味と働き方の両方に近く、${periodText(main.months)}ほどの学習を置けるなら、そのまま本命として調べ始めてよさそうです。`;}let second;if(later&&later.name!==main.name){second=`ただ、${later.name}までを今から予定表に入れる必要はありません。${main.name}の過去問や公式の出題範囲に触れ、${study<=2?"短い勉強時間でも続けられるか":"日々の勉強が苦にならないか"}を二週間ほど見てから、次の広げ方を考えるくらいが自然です。資格の数より、仕事や生活のどこで使うのかが言葉にできる方を優先してください。`;}else{second=`大切なのは資格名を増やすことではなく、学んだ内容を仕事や生活のどこで使うかを決めることです。公式の出題範囲と過去問を少し見て、二週間続けられた段階で教材や受験時期を具体化すると、勢いだけの購入を避けやすくなります。`;}const course=entry.name!==main.name?studyCourseFor(entry.name):null;const practice=course?`<div class="route-practice"><a class="btn" href="${escapeHtml(course.href)}#studySetup">${escapeHtml(course.name)}の「今日の5問」へ →</a><small>${course.name===entry.name?"無料の入門問題です。公式教材や試験範囲全体を網羅するものではありません。":"高校基礎の語彙練習です。特定の試験の全範囲に対応した教材ではありません。"}</small></div>`:"";return `<p>${escapeHtml(first)}</p>${practice}<p>${escapeHtml(second)}</p><div class="route-names">今回の検討候補：${route.map(x=>escapeHtml(x.name)).join(" ／ ")}</div>`}
function examInfoFor(name){return EXAM_SCHEDULES[name]||null}
function examToday(){return new Date().toLocaleDateString("sv-SE",{timeZone:"Asia/Tokyo"})}
function examExpired(info,today=examToday()){return info?.type==="fixed"&&Boolean(info.next)&&info.next<today}
function examLabelFor(name,today=examToday()){const info=examInfoFor(name);return info?(examExpired(info,today)?"公表済み日程は終了。次回は公式サイトで確認":info.label):""}
function renderExamInfo(item,today=examToday()){
 const info=examInfoFor(item.name);const source=(window.QUALIFICATION_SOURCES||{})[item.name];
 if(!info&&source?.group)return `<p class="exam-empty">複数の民間制度を含む資格名です。実施団体と正式な試験名を決めてから、日程・料金・出題範囲を確認してください。</p><a class="exam-official" href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">実施団体の例を確認 →</a>`;
 if(!info)return source?.url?`<p class="exam-empty">次回日程は掲載していません。受験資格・申込方法・料金と最新日程は公式情報を確認してください。${source.note?escapeHtml(source.note):""}</p><a class="exam-official" href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">実施団体の公式情報 →</a>`:'<p class="exam-empty">複数の制度を含む資格名です。受ける試験・研修の実施団体名を確認してから、公式の案内で日程・料金をご確認ください。</p>';
 const expired=examExpired(info,today);
 return `<div class="exam-date-main">${expired?"公表済みの日程（終了）：":""}${escapeHtml(info.label)}</div><div class="exam-row"><span>申込</span><b>${escapeHtml(expired?"次回日程は公式サイトで確認してください":info.application||"公式サイトで確認")}</b></div>${info.note?`<p class="exam-note">${escapeHtml(info.note)}</p>`:""}<a class="exam-official" href="${escapeHtml(info.url)}" target="_blank" rel="noopener noreferrer">公式日程を確認 →</a><small class="exam-verified">公式情報確認：${escapeHtml(info.verified.replaceAll("-","/"))}</small>`;
}
function resultText(result){const names=result.topTies.map(x=>x.name).join(" ／ ");return `資格ルート診断の候補：${names}${result.topTies.length>1?"（同率1位）":""}`}
function diagnosisShareData(result){const candidates=(result.ranked||[]).slice(0,5).map(item=>({name:item.name,score:Number.isFinite(item.score)?item.score:null,months:Number.isFinite(item.months)?item.months:null,desc:item.desc||""}));return {summary:resultText(result),candidates}}

function encodeShareToken(value){
 const binary=unescape(encodeURIComponent(JSON.stringify(value)));
 const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
 let output="";
 for(let i=0;i<binary.length;i+=3){
  const a=binary.charCodeAt(i),hasB=i+1<binary.length,hasC=i+2<binary.length;
  const b=hasB?binary.charCodeAt(i+1):0,c=hasC?binary.charCodeAt(i+2):0;
  output+=alphabet[a>>2]+alphabet[((a&3)<<4)|(b>>4)]+(hasB?alphabet[((b&15)<<2)|(c>>6)]:"=")+(hasC?alphabet[c&63]:"=");
 }
 return output.replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
function decodeShareToken(token){
 const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
 let input=String(token||"").replace(/-/g,"+").replace(/_/g,"/");
 while(input.length%4)input+="=";
 let binary="";
 for(let i=0;i<input.length;i+=4){
  const a=alphabet.indexOf(input[i]),b=alphabet.indexOf(input[i+1]),c=input[i+2]==="="?0:alphabet.indexOf(input[i+2]),d=input[i+3]==="="?0:alphabet.indexOf(input[i+3]);
  if(a<0||b<0||c<0||d<0)throw new Error("Invalid share token");
  binary+=String.fromCharCode((a<<2)|(b>>4));
  if(input[i+2]!=="=")binary+=String.fromCharCode(((b&15)<<4)|(c>>2));
  if(input[i+3]!=="=")binary+=String.fromCharCode(((c&3)<<6)|d);
 }
 const encoded=Array.from(binary,ch=>"%"+ch.charCodeAt(0).toString(16).padStart(2,"0")).join("");
 return JSON.parse(decodeURIComponent(encoded));
}
function compactShareData(value){
 return {v:1,t:String(value.summary||"共有された資格診断結果"),c:(value.candidates||[]).slice(0,5).map(c=>[String(c.name||""),Number.isFinite(c.score)?c.score:null,Number.isFinite(c.months)?c.months:null,String(c.desc||"")])};
}

function diagnosisShareUrl(result){const url=new URL("dashboard.html",location.href);url.searchParams.set("s",encodeShareToken(compactShareData(diagnosisShareData(result))));return url.toString()}

function showResult(){
 const ranked=getRankings();const main=ranked[0];const topTies=ranked.filter(x=>x.score===main.score);const route=routeFor(main);const matches=matchedConditions(main);
 $("typeName").textContent=typeFor(main);$("mainQualification").textContent=topTies.map(x=>x.name).join(" ／ ");
 $("mainDescription").textContent=topTies.length>1?"同じ点数の候補です。以下の詳細は学習期間が短い候補から表示しています。同率の資格も仕事内容・受験条件を比べて選んでください。":main.desc;
 $("matchConditions").textContent=matches.length?matches.join("・"):"条件を比べて検討";
 $("topTieNote").textContent=topTies.length>1?`同率1位：${topTies.length}資格。表示順は学習期間、次に五十音順です。`:"";
 $("topTieSummary").hidden=topTies.length<2;$("topTieSummary").innerHTML=topTieMarkup(topTies);
 $("metricScope").hidden=topTies.length<2;$("metricScope").textContent=topTies.length>1?`以下の目安は${main.name}について表示しています。`:"";
 $("metricCategory").textContent=categoryLabel(main.category);$("metricDifficulty").textContent=levelText(main.level);$("metricPeriod").textContent=periodText(main.months);$("metricUtility").textContent=main.utility;
 $("routeNarrative").innerHTML=routeNarrativeFor(main,route);$("examSchedule").innerHTML=renderExamInfo(main);
 const profile=qualificationPage(main.name);$("qualificationDetail").hidden=!profile;if(profile)$("qualificationDetail").href=profile;
 $("ranking").innerHTML=rankingGroups(ranked).map(item=>{const reasons=matchedConditions(item);const profile=qualificationPage(item.name);return `<div class="rank-row"><div class="rank-num">${item.rank}</div><div><div class="rank-name">${profile?`<a href="${profile}">${escapeHtml(item.name)}</a>`:`<span>${escapeHtml(item.name)}</span>`}<small>${categoryLabel(item.category)}</small></div><p class="rank-reasons">一致した条件：${reasons.length?reasons.map(escapeHtml).join("・"):"個別に比較してください"}</p></div><div class="rank-tie">${item.tied?"同率":""}</div></div>`}).join("");
 $("adviceList").innerHTML=adviceFor(main).map(([icon,title,text])=>`<div class="advice"><i>${icon}</i><div><b>${escapeHtml(title)}</b><p>${escapeHtml(text)}</p></div></div>`).join("");
 window.QualificationComparison?.render(ranked);$("result").classList.add("show");window.QualificationLearningGuide?.render(main,valueOf("goal"));$("mainQualification").focus({preventScroll:true});scrollToPanel($("result"));window.__lastResult={main,ranked,topTies,matches};track("diagnosis_complete");
}
function revealQuestion(event){
 // Pointer users keep their position. Correct an off-screen heading immediately;
 // reserve animated scrolling for deliberate start/restart and final results.
 if(event?.detail===0)els.title.focus({preventScroll:true});
 const rect=els.title.getBoundingClientRect?.();if(!rect)return;
 const inset=$("quizHeader").offsetHeight||64;
 const firstAnswer=els.grid.children[0]?.getBoundingClientRect?.();
 const actionHeight=document.querySelector(".quiz-actions")?.offsetHeight||96;
 const viewportHeight=window.visualViewport?.height||window.innerHeight;
 if(rect.top>=inset&&(firstAnswer?.bottom??rect.bottom)<=viewportHeight-actionHeight)return;
 const main=document.querySelector(".quiz-main");
 window.scrollTo({top:Math.max(0,window.scrollY+main.getBoundingClientRect().top-12),behavior:"instant"});
}
function nextQuestion(event){const question=QUESTIONS[state.index];if(!(state.answers[question.key]||[]).length)return;track("diagnosis_step",{step:state.index+1});if(state.index<QUESTIONS.length-1){state.index+=1;renderQuestion();revealQuestion(event)}else showResult()}function previousQuestion(event){if(state.index>0){state.index-=1;renderQuestion();revealQuestion(event)}}function restart(){state.index=0;state.answers={};$("result").classList.remove("show");renderQuestion();scrollToPanel($("diagnosis"));track("diagnosis_restart")}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}function track(eventName,params={}){
 // Let the answer/question paint before analytics does any work on the main thread.
 const send=()=>{if(window.SiteAnalytics){window.SiteAnalytics.track(eventName,params);return}window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:eventName,...params})};
 if(window.requestAnimationFrame)window.requestAnimationFrame(()=>setTimeout(send,0));else setTimeout(send,0);
}
function directoryMarkup(items,today=examToday()){return items.map(item=>`<article class="qualification-card"><div class="qualification-cat">${categoryLabel(item.category)}</div><strong>${escapeHtml(item.name)}</strong>${qualificationPage(item.name)?`<a class="qualification-detail" href="${qualificationPage(item.name)}">受験・学習ガイド →</a>`:""}<small><span class="dots">${dots(item.level)}</span><br>${periodText(item.months)}・実用性 ${item.utility}</small>${examLabelFor(item.name,today)?`<div class="qualification-exam">試験：${escapeHtml(examLabelFor(item.name,today))}</div>`:""}</article>`).join("")}
const directoryState={filter:"all",search:"",expanded:false};function renderDirectory(){const keyword=directoryState.search.trim().toLowerCase();const list=QUALIFICATIONS.filter(item=>{const catOk=directoryState.filter==="all"||item.category===directoryState.filter;const text=`${item.name} ${SEARCH_ALIASES[item.name]||""} ${categoryLabel(item.category)} ${item.tags.join(" ")}`.toLowerCase();return catOk&&(!keyword||text.includes(keyword))});const shouldLimit=directoryState.filter==="all"&&!keyword&&!directoryState.expanded;const visible=shouldLimit?list.slice(0,16):list;$("qualificationGrid").innerHTML=visible.length?directoryMarkup(visible):`<div class="empty">その条件では見つかりませんでした。検索語を短くしてお試しください。</div>`;const more=$("directoryMore");more.hidden=false;more.closest(".directory-more").classList.toggle("hidden",list.length<=16||directoryState.filter!=="all"||!!keyword);more.textContent=directoryState.expanded?"表示を少なくする":"一覧をすべて開く"}
function initDirectory(){const cats=[["all","すべて"],...Object.entries(CATEGORY_LABELS)];$("categoryFilters").innerHTML=cats.map(([key,label],i)=>`<button type="button" class="filter ${i===0?"active":""}" data-filter="${key}">${label}</button>`).join("");$("categoryFilters").addEventListener("click",e=>{const btn=e.target.closest(".filter");if(!btn)return;directoryState.filter=btn.dataset.filter;directoryState.expanded=false;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===btn));renderDirectory()});$("qualificationSearch").addEventListener("input",e=>{directoryState.search=e.target.value;renderDirectory()});$("directoryMore").addEventListener("click",()=>{directoryState.expanded=!directoryState.expanded;renderDirectory();if(!directoryState.expanded)$("qualificationList").scrollIntoView({behavior:"smooth",block:"start"})});renderDirectory()}
window.QualificationDiagnosis={qualifications:QUALIFICATIONS,questions:QUESTIONS,directoryMarkup,rankingGroups,scrollToPanel,renderExamInfo,resultText,rankingsFor(answers){const previous=state.answers;state.answers=answers;try{return getRankings()}finally{state.answers=previous}},matchesFor(item,answers){const previous=state.answers;state.answers=answers;try{return matchedConditions(item)}finally{state.answers=previous}}};
if(!els.next)return;
bindQuizTap(els.next,nextQuestion);bindQuizTap(els.back,previousQuestion);$("heroStart").addEventListener("click",()=>{scrollToPanel($("diagnosis"));track("diagnosis_start")});$("saveDiagnosisResult").addEventListener("click",()=>{const result=window.__lastResult;if(!result)return;try{const key="qualification-route:diagnosis-saved:v1";const saved=JSON.parse(localStorage.getItem(key)||"[]");const item={id:Date.now().toString(36),savedAt:new Date().toISOString(),...diagnosisShareData(result)};localStorage.setItem(key,JSON.stringify([item,...(Array.isArray(saved)?saved:[])].slice(0,20)));$("saveDiagnosisResult").textContent="保存しました";track("diagnosis_result_saved");}catch{$("saveDiagnosisResult").textContent="保存できませんでした";}});
$("copyDiagnosisUrl").addEventListener("click",async()=>{const result=window.__lastResult;if(!result)return;const url=diagnosisShareUrl(result);try{await navigator.clipboard.writeText(url);$("copyDiagnosisUrl").textContent="URLをコピーしました";}catch{window.prompt("共有URLをコピーしてください",url)}});
$("restartBtn").addEventListener("click",restart);$("printResult").addEventListener("click",()=>window.print());$("copyResult").addEventListener("click",async()=>{const r=window.__lastResult;if(!r)return;const text=`${resultText(r)}\n${location.href.split("#")[0]}`;try{await navigator.clipboard.writeText(text);$("copyResult").textContent="コピーしました";setTimeout(()=>$("copyResult").textContent="結果をコピー",1600)}catch{window.prompt("下の文章をコピーしてください",text)}});["shareX","shareXTop"].forEach(id=>$(id).addEventListener("click",()=>{const r=window.__lastResult;if(!r)return;track("result_share",{channel:"x"});const text=resultText(r);const url=`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(location.href.split("#")[0])}`;window.open(url,"_blank","noopener,noreferrer")}));["shareLine","shareLineTop"].forEach(id=>$(id).addEventListener("click",()=>{const r=window.__lastResult;if(r){track("result_share",{channel:"line"});window.open(`https://line.me/R/share?text=${encodeURIComponent(resultText(r)+"\nhttps://shikaku-route-jp.github.io/")}`,"_blank","noopener,noreferrer")}}));$("year").textContent=new Date().getFullYear();initDirectory();renderQuestion();
})();
