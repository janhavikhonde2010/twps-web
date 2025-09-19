// Rotating Tagline Strip Configuration
// This file allows easy editing of taglines without touching component code

export interface TaglineConfig {
  text: string;
  duration?: number; // Optional custom duration for this tagline
}

export const defaultTaglines: string[] = [
  "Your business. Just wiser. Your Digital Growth Assistant",
  "The wise parrot - Your Digital Growth Assistant", 
  "The wise parrot ❤️ your customers, the wise parrot ❤️ your business growth"
];

export const taglineSettings = {
  rotationInterval: 3500, // 3.5 seconds
  height: "60px",
  backgroundColor: "#ffffffcc", // Semi-transparent white
  textColor: "#374151", // Dark gray
  fontSize: "16px",
  showProgressIndicators: true,
  showCloseButton: true,
  fadeTransitionDuration: 600 // ms
};

// Builder.io content model schema
export const builderTaglineModel = {
  name: 'tagline-strip-content',
  fields: [
    {
      name: 'taglines',
      type: 'list',
      subFields: [
        { name: 'text', type: 'text', required: true },
        { name: 'duration', type: 'number', helperText: 'Optional custom duration in milliseconds' }
      ]
    },
    {
      name: 'settings',
      type: 'object',
      subFields: [
        { name: 'rotationInterval', type: 'number', defaultValue: 3500 },
        { name: 'height', type: 'text', defaultValue: '60px' },
        { name: 'backgroundColor', type: 'color', defaultValue: '#ffffffcc' },
        { name: 'textColor', type: 'color', defaultValue: '#374151' },
        { name: 'fontSize', type: 'text', defaultValue: '16px' }
      ]
    }
  ]
};

export default {
  defaultTaglines,
  taglineSettings,
  builderTaglineModel
};
