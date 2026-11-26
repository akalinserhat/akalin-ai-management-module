/**
 * @akalin/ai_management_module - Tip Tanımları (src/types/index.ts)
 */

export interface AiProtokol {
  id: number;
  ad: string;
  aciklama?: string;
  requestScript: string;
  responseScript: string;
  modelsScript?: string;
  sistemProtokoluMu: boolean;
  bagliSaglayiciSayisi: number;
}

export interface AiProtokolTestDto {
  protokolId?: number;
  requestScript: string;
  responseScript: string;
  modelsScript?: string;
  baseUrl: string;
  apiKey?: string;
  model: string;
  testMessage: string;
}

export interface AiScriptResponseOutput {
  content: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export interface FirmaTokenCuzdan {
  id: number;
  firmaId: number;
  firmaAdi: string;
  toplamYuklenenKredi: number;
  harcananKredi: number;
  kalanKredi: number;
  paketAdi: string;
  otomatikDurdurmaAktifMi: boolean;
  sonYuklemeTarihi?: string;
}

export interface TokenKrediYukleDto {
  firmaId: number;
  krediMiktari: number;
  paketAdi: string;
  aciklama?: string;
}

export interface AiTokenHarcamaGecmisi {
  id: number;
  firmaId: number;
  firmaAdi?: string;
  tarih: string;
  kullaniciId?: number;
  kullaniciAdi?: string;
  aiSaglayiciId?: number;
  saglayiciAdi?: string;
  modelAdi: string;
  promptTokens: number;
  completionTokens: number;
  toplamHamToken: number;
  modelKatsayisi: number;
  dusulenKredi: number;
  islemTuru: string;
  yanitSuresiMs: number;
  basariliMi: boolean;
  hataMesaji?: string;
}

export interface AiModelFiyatlandirma {
  id: number;
  modelPattern: string;
  krediCarpani: number;
  aciklama?: string;
  aktifMi: boolean;
}

export interface AiSaglayici {
  id: number;
  ad: string;
  saglayiciTuru: number;
  aiProtokolId?: number | null;
  baseUrl?: string;
  apiKey?: string;
  appId?: string;
  varsayilanModel?: string;
  desteklenenModeller?: string[];
  aktifMi: boolean;
  aciklama?: string;
  bagliAjanSayisi?: number;
  sistemKaydiMi?: boolean;
}

export interface ThinkPortGatewaySettings {
  globalRpm: number;
  maxConcurrentBrowsers: number;
  keepAliveIntervalSec: number;
  enableStealth: boolean;
  autoRotateProxyOn403: boolean;
}

export interface ThinkPortModelItem {
  id: string;
  name: string;
  provider?: string;
  vendor?: string;
  badge?: string;
  type?: string;
  description?: string;
  isLocal?: boolean;
  isImage?: boolean;
  gatewayAvailable?: boolean;
  aktifMi: boolean;
  ajanSayisi: number;
}

export interface ThinkPortSettings {
  id: number;
  ad: string;
  aiProtokolId?: number | null;
  aiProtokolAdi?: string;
  baseUrl: string;
  apiKey?: string;
  appId?: string;
  apiKeyTanimliMi: boolean;
  varsayilanModel: string;
  desteklenenModeller: string[];
  tumModeller?: ThinkPortModelItem[];
  timeoutSaniye: number;
  aktifMi: boolean;
  aciklama?: string;
  ajanSayisi: number;
  gatewayBaglantiDurumu: boolean;
  gatewaySettings: ThinkPortGatewaySettings;
}

export type AiHizliIstekUiAksiyonu =
  | 'YOK'
  | 'BULUT_DOSYA_SEC'
  | 'METIN_YAPISTIR_MODAL'
  | 'EXCEL_IMPORT'
  | 'CARI_SEC'
  | 'URUN_SEC'
  | 'OZEL_ROTA'
  | string;

export type AiAkisDugumuTipi =
  | 'BASLA'
  | 'BASLANGIC_GIRDI'
  | 'FORM_AC'
  | 'AI_ISLEM'
  | 'HAFIZA'
  | 'SCRIPT_ISLEM'
  | 'RAG_ARAC'
  | 'MCP_SORGULA'
  | 'KARAR_ONAY'
  | 'EKRAN_AC'
  | 'BELGE_OLUSTUR'
  | 'LOOP'
  | 'DONGU'
  | 'SONUC'
  | string;

export type AiAracDugumuTipi = 'RAG_ARAC' | (string & {});

export type RagAramaKapsami =
  | 'AKTIF_BULUT_DOSYASI'
  | 'BELGE_KLASORU'
  | 'TUM_FIRMA_BELGELERI';

export type RagAramaStratejisi =
  | 'HIBRIT_VEKTOR_KELIME'
  | 'BOLUM_VE_TABLO_ODAKLI'
  | 'TAM_DOKUMAN_PARCALARI';

export interface AiRagAracAyarlari {
  /** Hangi bulut dökümanlarının taranacağı */
  aramaKapsami: RagAramaKapsami;
  /** aramaKapsami === 'BELGE_KLASORU' ise taranacak klasör / belge_turu (örn: 'BshFiyatFarki', 'KampanyaBelgesi') */
  belgeTuruKlasoru?: string;
  /** Vektör ve tablo parça getirme stratejisi */
  aramaStratejisi: RagAramaStratejisi;
  /** Opsiyonel varsayılan section_title / tablo başlığı filtresi */
  varsayilanBolumFiltresi?: string;
  /** Tek sorguda getirilecek maksimum chunk sayısı (1 - 25) */
  topK: number;
  /** Minimum kosinüs / hibrit benzerlik skoru (0.00 - 0.95) */
  minBenzerlikSkoru: number;
  /** Sayfalara bölünmüş Markdown tablolarının komşu parçalarını sayfa sırasıyla koru */
  tabloOncelikliMi?: boolean;
  /** LLM'e dönen parçalarda sayfa numarası ve bölüm başlığı üst verisini dahil et */
  sayfaVeBolumKaynakGoster: boolean;
}

export interface AiBagliAracDugumu {
  /** Tekil araç düğümü kimliği (örn: 'RAG_ARAC_1762950000') */
  id: string;
  /** Bağlı olduğu ana AI_ISLEM düğümünün kimliği */
  parentNodeId: string;
  /** Araç düğümü tipi ('RAG_ARAC' vb.) */
  tip: AiAracDugumuTipi;
  /** Sabit düğüm başlığı (örn: 'RAG Sorgu Aracı') */
  baslik: string;
  /** Çalışma zamanında tetiklenecek MCP araç kodu (örn: 'erp_rag_search') */
  aracKodu: string;
  /** Araç aktif mi? */
  aktifMi: boolean;
  /** Opsiyonel: AI İşlemi düğümünün bu aracı nasıl kullanacağına dair ek bağlam notu */
  aciklama?: string;
  /** 2B serbest tuval X koordinatı */
  pozisyonX?: number;
  /** 2B serbest tuval Y koordinatı */
  pozisyonY?: number;
  /** RAG Sorgu Aracı yapılandırma parametreleri */
  ragAyarlari?: AiRagAracAyarlari;
}

export interface FlowchartNodeJsonSchemaProperty {
  type: 'string' | 'number' | 'boolean' | 'object' | 'array';
  title: string;
  description: string;
  expression: string;
  format?: string;
  enum?: string[];
  required?: boolean;
  properties?: Record<string, FlowchartNodeJsonSchemaProperty>;
  itemsType?: 'string' | 'number' | 'boolean' | 'object' | 'array';
  itemsProperties?: Record<string, FlowchartNodeJsonSchemaProperty>;
  additionalProperties?: boolean;
  example?: any;
}

export interface FlowchartNodeJsonSchema {
  $schema: string;
  schemaId: string;
  title: string;
  type: 'object';
  nodeType: AiAkisDugumuTipi;
  description: string;
  required: string[];
  properties: Record<string, FlowchartNodeJsonSchemaProperty>;
  examplePayload: Record<string, any>;
}

export interface FlowchartAttachedFileBinding {
  /** Tekil bağlama anahtarı (örn: 'importedFiles_all', 'importedFiles_first', 'eklenenBelgeler', 'birlestirilmisMetin') */
  id: string;
  /** Kaynak düğüm kimliği */
  sourceNodeId: string;
  /** Kaynak düğüm başlığı (örn: 'Form Aç (Dosya İçeri Aktar)') */
  sourceNodeTitle: string;
  /** Seçilen belge eki başlığı (örn: 'İçe Aktarılan Belge (Tekli Dosya Eki)') */
  label: string;
  /** Seçim açıklaması / kapsamı */
  description?: string;
  /** Şema yolu / ifade (örn: '$onceki.belgeVerisi.importedFiles') */
  expressionPath: string;
  /** Aktarım modu: 'all_files' | 'first_file' | 'extracted_text' */
  attachmentMode: 'all_files' | 'first_file' | 'extracted_text';
  /** Önceki düğümün (FileImportPage) izin verdiği dosya formatları / seçim modu özeti */
  fileFilterSummary?: string;
  selectionMode?: 'single' | 'multiple';
}

export interface AiOncekiDugumGirdiAyarlari {
  /** Önceki düğümden bilgi ve belge aktarımı aktif mi? (Varsayılan: true) */
  aktifMi?: boolean;
  /** Hangi önceki düğümden veri alınacağı ('OTOMATIK_ONCEKI' | 'TUM_ONCEKILER' | düğüm ID'si) */
  kaynakDugumId?: 'OTOMATIK_ONCEKI' | 'TUM_ONCEKILER' | string;
  /** Önceki düğümde yüklenen/içeri aktarılan belge ve dosya eklerini aktar (Varsayılan: true) */
  belgeleriAktar?: boolean;
  /** Önceki düğümde açılan form/kart üzerinde kaydedilen yapısal verileri (JSON) aktar (Varsayılan: true) */
  formVerileriniAktar?: boolean;
  /** Önceki düğümün AI analiz çıktısını ve kullanıcı mesaj bağlamını aktar (Varsayılan: true) */
  aiCiktisiniAktar?: boolean;
  /** Seçilen / kullanılan n8n tarzı dinamik değişken ifadeleri */
  seciliDegiskenler?: string[];
  /** Ataç (Paperclip) menüsünden Prompt'a bağlanan önceki düğüm dosya/belge ekleri */
  bagliBelgeEkleri?: FlowchartAttachedFileBinding[];
}

export interface AiAkisDugumu {
  id: string;
  tip: AiAkisDugumuTipi;
  baslik: string;
  prompt: string;
  aracKodu?: string;
  uiAksiyonu?: AiHizliIstekUiAksiyonu;
  hedefRota?: string;
  mcpVarlikId?: string;
  modulKodu?: string;
  modulAdi?: string;
  varlikKodu?: string;
  varlikAdi?: string;
  varlikTuru?: 'liste' | 'belge' | 'kart' | string;
  kayitBekle?: boolean;
  kayitSonrasiTeyitEt?: boolean;
  sonrakiDugumId?: string;
  evetDugumId?: string;
  hayirDugumId?: string;
  hizliErisimDugmesi?: boolean;
  hizliErisimAktifMi?: boolean;
  dugmeBasligi?: string;
  dugmeMetni?: string;
  kullaniciMesaji?: string;
  /** Seçilen sayfanın [sayfaİsmi]SettingsForExternal.tsx bileşeninden gelen harici düğüm ayarları */
  hariciSayfaAyarlari?: Record<string, any>;
  /** Hafıza (HAFIZA) düğümü için kaydedilecek dosya adı (uzantısız veya tam, örn: 'fiyat_farki_tablosu') */
  dosyaAdi?: string;
  /** Hafıza (HAFIZA) düğümü için dosya uzantısı ('csv' | 'json' | 'txt' | 'md' | 'xml') */
  dosyaUzantisi?: string;
  /** Hafıza (HAFIZA) düğümü için hangi önceki düğüm verisinin depolanacağı */
  veriKaynagi?: string;
  /** Hafıza (HAFIZA) düğümü için yazma modu ('UZERINE_YAZ' | 'SONUNA_EKLE') */
  yazmaModu?: string;
  /** Script İşlemi (SCRIPT_ISLEM) düğümü için okunacak hafıza dosyası adı (örn: 'fiyat_farki_tablosu.csv') */
  kaynakDosyaAdi?: string;
  /** Script İşlemi (SCRIPT_ISLEM) düğümünde çalıştırılacak JavaScript kodu */
  scriptKodu?: string;
  /** Düğüm aktif mi? (Varsayılan: true) */
  aktifMi?: boolean;
  /** 2B serbest tuval X koordinatı */
  pozisyonX?: number;
  /** 2B serbest tuval Y koordinatı */
  pozisyonY?: number;
  /** Belge Oluştur (BELGE_OLUSTUR) düğümünde belgenin taslak olarak mı hazırlanacağı (Varsayılan: true) */
  taslakOlarakOlustur?: boolean;
  /** AI İşlemi (AI_ISLEM) düğümüne bağlanan alt araç düğümleri (örn: RAG Sorgu Aracı) */
  bagliAraclar?: AiBagliAracDugumu[];
  /** Kendisinden önce gelen düğümden bilgi, form verisi ve belge alma yapılandırması (n8n Input Binding) */
  oncekiDugumGirdisi?: AiOncekiDugumGirdiAyarlari;
  /** Bu düğümün bir sonraki düğüme vermeyi taahhüt ettiği sabit JSON Schema sözleşmesi */
  ciktiJsonSemasi?: FlowchartNodeJsonSchema;
  /** AI İşlemi (AI_ISLEM) düğümünün görev modu: 'STANDART_MUHAKEME' | 'SCRIPT_KODU_YAZ' */
  islevTuru?: 'STANDART_MUHAKEME' | 'SCRIPT_KODU_YAZ' | string;
  /** Script İşlemi (SCRIPT_ISLEM) için kod kaynağı: 'STATIK_KOD' | 'AI_ISLEMDEN_DINAMIK' */
  scriptKaynagi?: 'STATIK_KOD' | 'AI_ISLEMDEN_DINAMIK' | string;
  /** Script İşlemi (SCRIPT_ISLEM) kodu dinamik alacaksa kaynak AI_ISLEM düğümünün ID'si ('OTOMATIK_ONCEKI' veya spesifik düğüm id) */
  kaynakAiDugumId?: string;
  /** Script İşlemi (SCRIPT_ISLEM) düğümünün akıştaki tüm düğümlerin verisine getNode ile erişmesine izin verilsin mi (varsayılan true) */
  tumDugumlereIzinVer?: boolean;
  /** Script İşlemi (SCRIPT_ISLEM) düğümünden erişimi bilhassa kapatılan / engellenen düğüm ID'leri (kara liste) */
  kisitlananDugumIdleri?: string[];
  /** Döngü (LOOP) düğümü için çalışma modu: 'SENKRON' (Sync / Sıralı) | 'ASENKRON' (Async / Paralel) */
  donguModu?: 'SENKRON' | 'ASENKRON' | string;
  /** Döngü (LOOP) düğümü için veri kaynağı: 'ONCEKI_CIKTI_LISTESI' | 'SAYFA_SAYISI' | 'SAYI_ARALIGI' | 'METIN_PARCALARI' */
  donguKaynagi?: 'ONCEKI_CIKTI_LISTESI' | 'SAYFA_SAYISI' | 'SAYI_ARALIGI' | 'METIN_PARCALARI' | string;
  /** Döngü (LOOP) düğümü için iterasyon değişken adı (örn: 'item', 'sayfa', 'parca') */
  donguDegiskeniAdi?: string;
  /** Döngü (LOOP) düğümü için maksimum tekrar / iterasyon sayısı (güvenlik sınırı, varsayılan 50) */
  donguMaksimumTekrar?: number;
  /** Döngü (LOOP) düğümü ASENKRON modda iken eşzamanlı çalışacak paralel worker / concurrency sayısı (varsayılan: 3) */
  donguEsZamanliGorevSayisi?: number;
  /** Döngü (LOOP) düğümü hata durumunda devam etsin mi? ('DURDUR' | 'DEVAM_ET') */
  donguHataDavranisi?: 'DURDUR' | 'DEVAM_ET' | string;
  /** Döngü (LOOP) düğümünün her iterasyonda çalıştıracağı alt düğümün / gövde düğümünün ID'si */
  donguGirisDugumId?: string;
  /** Döngü tamamlandığında sonuçların birleştirilme formatı: 'DIZI' | 'METIN_BIRLESTIR' | 'NESNE_LISTESI' */
  donguBirlestirmeModu?: 'DIZI' | 'METIN_BIRLESTIR' | 'NESNE_LISTESI' | string;
}

export interface AiHizliIstek {
  id?: string;
  baslik: string;
  prompt?: string;
  ikon?: string;
  uiAksiyonu?: AiHizliIstekUiAksiyonu;
  uiParametreleriJson?: string;
  sira?: number;
  aktifMi?: boolean;
  hizliErisimDugmesi?: boolean;
  dugmeBasligi?: string;
  tetiklemeAnahtarlari?: string;
  akisDugumleri?: AiAkisDugumu[];
}

export interface AiAjan {
  id: number;
  uygulamaId?: string;
  ad: string;
  kod: string;
  ajanId?: string;
  rol?: string;
  aciklama?: string;
  ikon?: string;
  renk?: string;
  kapsam?: number; // 1: ERP, 2: ADMIN
  ustAjanId?: number | null;
  ustAjanAdi?: string;
  kurallar?: any[];
  aiSaglayiciId?: number | null;
  modelAdi?: string;
  sicaklik?: number;
  maxTokens?: number;
  hafizaAktifMi?: boolean;
  hafizaMaxKayit?: number;
  hafizaSaklamaGun?: number;
  hafizaAramaTopK?: number;
  gozlemciAktifMi?: boolean;
  gozlemciDevreDisi?: boolean;
  aktifMi: boolean;
  sistemKaydiMi: boolean;
  ajanAraclari?: any[];
  hizliIstekler?: AiHizliIstek[];
}

export interface AiAracKatalogItem {
  id?: number;
  kod: string;
  ad: string;
  aciklama?: string;
  kategori?: string;
  parametreSemasi?: any;
}

export interface AiAracSablonItem {
  id?: number;
  kod: string;
  ad: string;
  aciklama?: string;
  aracKodlari?: string[];
}

export interface IAiManagementAdapter {
  protokol: {
    getAll(): Promise<AiProtokol[]>;
    getById(id: number): Promise<AiProtokol>;
    create(data: Partial<AiProtokol>): Promise<AiProtokol>;
    update(id: number, data: Partial<AiProtokol>): Promise<AiProtokol>;
    delete(id: number): Promise<void>;
    testProtocol(dto: AiProtokolTestDto): Promise<AiScriptResponseOutput>;
  };
  token: {
    getTumCuzdanlar(): Promise<FirmaTokenCuzdan[]>;
    getCuzdan(firmaId?: number): Promise<FirmaTokenCuzdan>;
    krediYukle(dto: TokenKrediYukleDto): Promise<FirmaTokenCuzdan>;
    getHarcamalar(firmaId?: number, take?: number): Promise<AiTokenHarcamaGecmisi[]>;
    getTarifeler(): Promise<AiModelFiyatlandirma[]>;
    saveTarife(dto: Partial<AiModelFiyatlandirma>): Promise<AiModelFiyatlandirma>;
    deleteTarife(id: number): Promise<void>;
  };
  saglayici: {
    getAll(): Promise<AiSaglayici[]>;
    getById(id: number): Promise<AiSaglayici>;
    create(data: Partial<AiSaglayici>): Promise<AiSaglayici>;
    update(id: number, data: Partial<AiSaglayici>): Promise<AiSaglayici>;
    delete(id: number): Promise<void>;
    testConnection(id: number): Promise<{ success: boolean; message: string }>;
    testStandalone(data: any): Promise<{ success: boolean; message: string }>;
    reset(id: number): Promise<void>;
    fetchModels(id: number): Promise<string[]>;
  };
  ajan: {
    getAll(): Promise<AiAjan[]>;
    getById(id: number): Promise<AiAjan>;
    create(data: Partial<AiAjan>): Promise<AiAjan>;
    update(id: number, data: Partial<AiAjan>): Promise<AiAjan>;
    delete(id: number): Promise<void>;
    getKatalog(): Promise<AiAracKatalogItem[]>;
    getSablonlar(): Promise<AiAracSablonItem[]>;
    setAjanAraclari(agentId: number, aracKodlari: string[]): Promise<void>;
  };
  ayarlar: {
    getYanitSenteziAyar(): Promise<boolean>;
    setYanitSenteziAyar(aktif: boolean): Promise<void>;
  };
}
