import { Builder } from '@builder.io/react';
import RotatingTaglineStrip from './RotatingTaglineStrip';

// Register the component with Builder.io
Builder.registerComponent(RotatingTaglineStrip, {
  name: 'RotatingTaglineStrip',
  friendlyName: 'Rotating Tagline Strip',
  description: 'A fixed-position strip with rotating taglines at the bottom of the viewport',
  image: 'https://cdn.builder.io/api/v1/image/assets%2Fc6ae08b9a99c481b9453a29745a0b6b7%2F5a4e88d2b8a740d7987f96abfcf9ac10?format=webp&width=800',
  
  inputs: [
    {
      name: 'taglines',
      type: 'list',
      friendlyName: 'Taglines',
      description: 'List of rotating taglines to display',
      defaultValue: [
        "Your business. Just wiser. Your Digital Growth Assistant",
        "The wise parrot - Your Digital Growth Assistant", 
        "The wise parrot ❤️ your customers, the wise parrot ❤️ your business growth"
      ],
      subFields: [
        {
          name: 'text',
          type: 'string',
          friendlyName: 'Tagline Text',
          required: true
        }
      ]
    },
    {
      name: 'rotationInterval',
      type: 'number',
      friendlyName: 'Rotation Interval (ms)',
      description: 'Time between tagline changes in milliseconds',
      defaultValue: 3500,
      min: 1000,
      max: 10000
    },
    {
      name: 'height',
      type: 'string',
      friendlyName: 'Strip Height',
      description: 'Height of the tagline strip (e.g., "60px", "4rem")',
      defaultValue: '60px'
    },
    {
      name: 'backgroundColor',
      type: 'color',
      friendlyName: 'Background Color',
      description: 'Background color of the strip (supports transparency)',
      defaultValue: '#ffffffcc'
    },
    {
      name: 'textColor',
      type: 'color',
      friendlyName: 'Text Color',
      description: 'Color of the tagline text',
      defaultValue: '#374151'
    },
    {
      name: 'fontSize',
      type: 'string',
      friendlyName: 'Font Size',
      description: 'Font size of the tagline text (e.g., "16px", "1rem")',
      defaultValue: '16px'
    }
  ],
  
  // Make it available in specific sections
  canHaveChildren: false,
  noWrap: true,
  
  // Default style overrides
  defaultStyles: {
    position: 'fixed',
    bottom: '0',
    left: '0',
    right: '0',
    zIndex: '40'
  }
});

export default RotatingTaglineStrip;
