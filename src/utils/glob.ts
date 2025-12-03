/**
 * Glob pattern matching utility
 * Converts glob patterns to regular expressions for matching strings
 */

/**
 * Convert a glob pattern to a regular expression
 * Supports:
 * - * (matches any characters except /)
 * - ** (matches any characters including /)
 * - ? (matches single character)
 * - [abc] (matches any character in set)
 * - {a,b,c} (matches any of the alternatives)
 */
export function globToRegex(pattern: string): RegExp {
  let regexPattern = '^';
  let i = 0;

  while (i < pattern.length) {
    const char = pattern[i];

    switch (char) {
      case '*':
        // Check for **
        if (pattern[i + 1] === '*') {
          regexPattern += '.*';
          i += 2;
          // Skip trailing /
          if (pattern[i] === '/') {
            regexPattern += '\\/';
            i++;
          }
        } else {
          // Single * matches anything except /
          regexPattern += '[^/]*';
          i++;
        }
        break;

      case '?':
        // ? matches any single character except /
        regexPattern += '[^/]';
        i++;
        break;

      case '[':
        // Character class
        const closeIndex = pattern.indexOf(']', i);
        if (closeIndex !== -1) {
          const classContent = pattern.slice(i + 1, closeIndex);
          regexPattern += '[' + classContent.replace(/\\/g, '\\\\') + ']';
          i = closeIndex + 1;
        } else {
          regexPattern += '\\[';
          i++;
        }
        break;

      case '{':
        // Brace expansion
        const closeBraceIndex = pattern.indexOf('}', i);
        if (closeBraceIndex !== -1) {
          const options = pattern.slice(i + 1, closeBraceIndex).split(',');
          regexPattern += '(' + options.join('|') + ')';
          i = closeBraceIndex + 1;
        } else {
          regexPattern += '\\{';
          i++;
        }
        break;

      case '.':
      case '+':
      case '^':
      case '$':
      case '(':
      case ')':
      case '|':
      case '\\':
        // Escape special regex characters
        regexPattern += '\\' + char;
        i++;
        break;

      default:
        regexPattern += char;
        i++;
    }
  }

  regexPattern += '$';
  return new RegExp(regexPattern);
}

/**
 * Test if a string matches a glob pattern
 */
export function matchGlob(str: string, pattern: string): boolean {
  const regex = globToRegex(pattern);
  return regex.test(str);
}

/**
 * Filter an array of strings by glob pattern
 */
export function filterByGlob<T>(
  items: T[],
  pattern: string,
  getPath: (item: T) => string = (item) => String(item)
): T[] {
  const regex = globToRegex(pattern);
  return items.filter((item) => regex.test(getPath(item)));
}

/**
 * Check if multiple patterns match a string
 * Returns true if ANY pattern matches
 */
export function matchAnyGlob(str: string, patterns: string[]): boolean {
  return patterns.some((pattern) => matchGlob(str, pattern));
}

/**
 * Check if multiple patterns match a string
 * Returns true only if ALL patterns match
 */
export function matchAllGlobs(str: string, patterns: string[]): boolean {
  return patterns.every((pattern) => matchGlob(str, pattern));
}

/**
 * Create a glob matcher function for reuse
 */
export function createGlobMatcher(pattern: string): (str: string) => boolean {
  const regex = globToRegex(pattern);
  return (str: string) => regex.test(str);
}
