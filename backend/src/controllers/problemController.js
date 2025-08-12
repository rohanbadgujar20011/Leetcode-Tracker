import Problem from '../models/Problem.js';

export const createProblem = async (req, res, next) => {
  try {
    const payload = { ...req.body, owner: req.user._id };
    const problem = await Problem.create(payload);
    res.status(201).json(problem);
  } catch (err) {
    if (err.code === 11000) {
      res.status(400);
      return next(new Error('Problem number must be unique'));
    }
    next(err);
  }
};

export const getProblems = async (req, res, next) => {
  try {
    const { q, difficulty, solved, needsReview, page = 1, limit = 20 } = req.query;
    const filter = { owner: req.user._id };
    if (q) {
      const num = Number(q);
      if (!Number.isNaN(num)) filter.problemNumber = num;
      else filter.title = { $regex: q, $options: 'i' };
    }
    if (difficulty) filter.difficulty = difficulty.toLowerCase();
    if (solved !== undefined) filter.solved = solved === 'true';
    if (needsReview !== undefined) filter.needsReview = needsReview === 'true';

    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Problem.find(filter).sort({ problemNumber: 1 }).skip(skip).limit(Number(limit)),
      Problem.countDocuments(filter),
    ]);

    res.json({ items, total, page: Number(page), limit: Number(limit) });
  } catch (err) {
    next(err);
  }
};

export const getProblemById = async (req, res, next) => {
  try {
    const problem = await Problem.findOne({ _id: req.params.id, owner: req.user._id });
    if (!problem) {
      res.status(404);
      throw new Error('Problem not found');
    }
    res.json(problem);
  } catch (err) {
    next(err);
  }
};

export const updateProblem = async (req, res, next) => {
  try {
    const updated = await Problem.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      req.body,
      {
      new: true,
      runValidators: true,
      }
    );
    if (!updated) {
      res.status(404);
      throw new Error('Problem not found');
    }
    res.json(updated);
  } catch (err) {
    if (err.code === 11000) {
      res.status(400);
      return next(new Error('Problem number must be unique'));
    }
    next(err);
  }
};

export const deleteProblem = async (req, res, next) => {
  try {
    const deleted = await Problem.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
    if (!deleted) {
      res.status(404);
      throw new Error('Problem not found');
    }
    res.json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
};

export const getProblemStats = async (req, res, next) => {
  try {
    const ownerId = req.user._id;
    const [result] = await Problem.aggregate([
      { $match: { owner: ownerId } },
      {
        $facet: {
          solved: [
            { $group: { _id: '$solved', count: { $sum: 1 } } },
          ],
          review: [
            { $group: { _id: '$needsReview', count: { $sum: 1 } } },
          ],
          language: [
            { $unwind: { path: '$solutions', preserveNullAndEmptyArrays: false } },
            { $project: { lang: { $toLower: '$solutions.language' } } },
            { $group: { _id: '$lang', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
          ],
        },
      },
    ]);

    const normalize = (arr, keys) => {
      const map = Object.fromEntries((arr || []).map((x) => [String(x._id), x.count]));
      return keys.reduce((acc, k) => ({ ...acc, [k]: map[k] || 0 }), {});
    };

    const solved = normalize(result?.solved || [], ['true', 'false']);
    const review = normalize(result?.review || [], ['true', 'false']);
    const language = (result?.language || []).map((x) => ({ language: x._id || 'unknown', count: x.count }));

    res.json({
      solved: { true: solved['true'], false: solved['false'] },
      review: { true: review['true'], false: review['false'] },
      language,
    });
  } catch (err) {
    next(err);
  }
};


