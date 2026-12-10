import React from 'react';

// Renders plain text where **double stars** mark bold words. Never renders HTML.
const RichText = ({ text = '' }) =>
  String(text)
    .split(/(\*\*[^*]+\*\*)/g)
    .map((part, i) =>
      part.startsWith('**') && part.endsWith('**') && part.length > 4
        ? <strong key={i}>{part.slice(2, -2)}</strong>
        : <React.Fragment key={i}>{part}</React.Fragment>
    );

export default RichText;
