import { CamarcoParser } from '../domain/parser.js';

export class GetCacIndex {
  constructor(camarcoApi, notificationAdapter) {
    this.camarcoApi = camarcoApi;
    this.notificationAdapter = notificationAdapter;
  }

  async execute() {
    console.log('Fetching latest indicator from CAMARCO...');
    const post = await this.camarcoApi.fetchLatestIndicador();
    
    console.log(`Processing post: "${post.title.rendered}"`);
    const values = CamarcoParser.parse(post.content.rendered);

    const message = `CAC: ${values.construccion.valor || 'N/A'} (${values.construccion.variacion || '0'}%). Mat: ${values.materiales.valor || 'N/A'} (${values.materiales.variacion || '0'}%). MO: ${values.manoDeObra.valor || 'N/A'} (${values.manoDeObra.variacion || '0'}%)`;
    
    await this.notificationAdapter.notify(message);
    
    return values;
  }
}
