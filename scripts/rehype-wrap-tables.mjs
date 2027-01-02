function wrapTables(node) {
  if (!node || !Array.isArray(node.children)) return;
  for (let index = 0; index < node.children.length; index += 1) {
    const child = node.children[index];
    if (child?.type === 'element' && child.tagName === 'table') {
      node.children[index] = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-scroll'] },
        children: [child],
      };
      continue;
    }
    wrapTables(child);
  }
}

export function rehypeWrapTables() {
  return (tree) => {
    wrapTables(tree);
  };
}
