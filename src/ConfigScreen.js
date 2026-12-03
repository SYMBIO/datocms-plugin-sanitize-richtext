import { useState } from 'react';
import { DEFAULT_ALWAYS_ALLOWED_TAGS } from './sanitize';

const fieldStyle = { display: 'block', marginBottom: '8px' };
const hintStyle = { margin: '0 0 16px', color: '#666', fontSize: '13px' };

export default function ConfigScreen({ ctx }) {
  const saved = ctx.plugin.attributes.parameters || {};
  const [restrictToToolbar, setRestrictToToolbar] = useState(saved.restrictToToolbar === true);
  const [alwaysAllowedTags, setAlwaysAllowedTags] = useState(
    typeof saved.alwaysAllowedTags === 'string'
      ? saved.alwaysAllowedTags
      : DEFAULT_ALWAYS_ALLOWED_TAGS.join(', '),
  );
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    try {
      await ctx.updatePluginParameters({ ...saved, restrictToToolbar, alwaysAllowedTags });
      ctx.notice('Settings saved.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="restrictToToolbar" style={fieldStyle}>
        <input
          id="restrictToToolbar"
          type="checkbox"
          checked={restrictToToolbar}
          onChange={(event) => setRestrictToToolbar(event.target.checked)}
        />
        {' '}
        Only keep the tags each field&apos;s HTML editor toolbar can produce
      </label>
      <p style={hintStyle}>
        For example, a field whose toolbar only has &quot;Bold&quot; drops pasted headings and
        lists. Fields whose toolbar includes &quot;Show source&quot; are not restricted.
      </p>

      <label htmlFor="alwaysAllowedTags" style={fieldStyle}>
        Tags always kept, comma separated
        <input
          id="alwaysAllowedTags"
          type="text"
          value={alwaysAllowedTags}
          disabled={!restrictToToolbar}
          onChange={(event) => setAlwaysAllowedTags(event.target.value)}
          style={{ display: 'block', width: '100%', marginTop: '4px' }}
        />
      </label>
      <p style={hintStyle}>
        Paragraphs are always kept. Tags the plugin removes everywhere cannot be added here.
      </p>

      <button type="submit" disabled={saving}>Save settings</button>
    </form>
  );
}
