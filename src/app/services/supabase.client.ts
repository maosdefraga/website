
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://gacmvkluorveeeulhqpk.supabase.co';

const supabaseKey = 'sb_publishable_I5f08pxKMU23Q_NFvfPp4A_eXe_ECM2';

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
