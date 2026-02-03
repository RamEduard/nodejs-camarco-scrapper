export class CamarcoApi {
  constructor() {
    this.endpoint = 'https://www.camarco.org.ar/wp-json/wp/v2/posts?categories=229';
    // Handle certificate verification issues often found in some government/official sites in Argentina
    if (process.env.NODE_ENV !== 'production') {
      process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
    }
  }

  async fetchLatestIndicador() {
    try {
      const response = await fetch(this.endpoint, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        }
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const posts = await response.json();
      
      // Look for the object whose title.rendered includes 'Indicador CAMARCO'
      const indicadorPost = posts.find(post => 
        post.title.rendered.includes('Indicador CAMARCO')
      );

      if (!indicadorPost) {
        throw new Error('No "Indicador CAMARCO" post found in the latest entries.');
      }

      return indicadorPost;
    } catch (error) {
      console.error('Failed to fetch from CAMARCO API:', error.message);
      throw error;
    }
  }
}
