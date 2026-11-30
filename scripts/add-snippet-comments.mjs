#!/usr/bin/env node
/**
 * Script to add JS-dependency comments to HTML snippets
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const snippetsDir = path.join(__dirname, '..', 'snippets');

// Read all HTML files in snippets directory (both core and extended)
const snippetDirs = ['core', 'extended'].map(d => path.join(snippetsDir, d));
const files = [];

snippetDirs.forEach(dir => {
  if (fs.existsSync(dir)) {
    // Recursively find all .html files
    const findHtmlFiles = (currentDir) => {
      const entries = fs.readdirSync(currentDir, { withFileTypes: true });
      entries.forEach(entry => {
        const fullPath = path.join(currentDir, entry.name);
        if (entry.isDirectory()) {
          findHtmlFiles(fullPath);
        } else if (entry.isFile() && entry.name.endsWith('.html')) {
          files.push(fullPath);
        }
      });
    };
    findHtmlFiles(dir);
  }
});

files.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Check if this snippet requires JS (has data-bsx-action)
  const requiresJS = content.includes('data-bsx-action');
  
  if (requiresJS) {
    // Add comment before opening html tag or at beginning of file if not already present
    if (!content.includes('<!-- Requires bootstrap5-transitions.js -->')) {
      content = `<!-- Requires bootstrap5-transitions.js -->\n${content}`;
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated: ${filePath}`);
    }
  }
});

console.log('Done! Added JS-dependency comments to snippets.');

// Also add CSS-only comments
files.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');
  
  const requiresJS = content.includes('data-bsx-action');
  const hasCSSOnlyComment = content.includes('<!-- CSS-only') || content.includes('No JavaScript required');
  const hasRequiresComment = content.includes('<!-- Requires bootstrap5-transitions.js -->');
  const hasBootstrapBundleComment = content.includes('<!-- Requires Bootstrap bundle');
  
  if (!requiresJS && !hasCSSOnlyComment && !hasBootstrapBundleComment && !hasRequiresComment) {
    content = `<!-- CSS-only hover effect. No JavaScript required. -->\n${content}`;
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated (CSS): ${filePath}`);
  }
});

console.log('Done! Added CSS-only comments to snippets.');
