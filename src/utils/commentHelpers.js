export function getNextId(comments) {
  let max = 0;
  const walk = (list) => {
    list.forEach((c) => {
      if (c.id > max) max = c.id;
      if (c.replies?.length) walk(c.replies);
    });
  };
  walk(comments);
  return max + 1;
}

export function updateScore(tree, id, delta) {
  return tree.map((c) => {
    if (c.id === id) {
      return { ...c, score: Math.max(0, c.score + delta) };
    }
    if (c.replies?.length) {
      return { ...c, replies: updateScore(c.replies, id, delta) };
    }
    return c;
  });
}

export function addReply(tree, parentId, reply) {
  return tree.map((c) => {
    if (c.id === parentId) {
      return { ...c, replies: [...c.replies, reply] };
    }
    if (c.replies?.length) {
      return { ...c, replies: addReply(c.replies, parentId, reply) };
    }
    return c;
  });
}

export function updateContent(tree, id, content) {
  return tree.map((c) => {
    if (c.id === id) return { ...c, content };
    if (c.replies?.length) {
      return { ...c, replies: updateContent(c.replies, id, content) };
    }
    return c;
  });
}

export function deleteComment(tree, id) {
  return tree
    .filter((c) => c.id !== id)
    .map((c) => ({
      ...c,
      replies: c.replies?.length ? deleteComment(c.replies, id) : [],
    }));
}
