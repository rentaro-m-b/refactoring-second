import { statement } from './statement.js';
import { statementHtml } from './statement.js';

import invoices from './invoices.json' with { type: 'json' };
import plays from './plays.json' with { type: 'json' };

const result = statement(invoices[0], plays);
console.log(result);
