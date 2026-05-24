# Contributing to VöcabLab

Thank you for your interest in contributing to VöcabLab.

VöcabLab is a multilingual vocabulary learning platform focused on local-first learning, interactive quizzes, pronunciation practice, and clean user experience.

We welcome:

- Bug fixes
- Improvements
- Refactoring
- UI/UX enhancements
- Accessibility improvements
- Documentation updates
- New quiz ideas
- And all other improvements

Please read this document before submitting changes.

For setup of development environment and prerequisites please refer [README.md](./README.md).

## Contribution Workflow

Always create an issue first before starting with the changes.

1. Fork the Repository
   - Create your own fork of the repository.
2. Create a Feature Branch
   - Create a branch with meaningful name like below

   ```
    feature/add-audio-waveform
    fix/image-upload-bug
    refactor/language-service
   ```

   - Please do not create branches with generic name like `bug-fx`, `issue-fix`, `enhancement-1`, etc.

3. Make Your Changes
   - Keep changes:
     - Focused
     - Minimal
     - Readable
     - Properly tested

4. Test Before Submitting
   - Please ensure:
     - Frontend builds successfully
     - Backend starts without errors
     - Existing functionality still works
     - No console errors are introduced
5. Commit Your Changes
   - Use clear commit messages like below

   ```
    feature: add pronunciation replay button
    fix: resolve image upload bug
    refactor: simplify language context state
    docs: improve setup instructions
   ```

   - Please avoid messages like

   ```
    bugfix
    new feature added
    refactored
   ```

6. Open a Pull Request
   - Include:
     - Clear explanation of the change
     - Screenshots for UI updates (if applicable)
     - Steps to test the feature/fix
     - Related issue references
   - Keep pull requests focused on one topic whenever possible.

## Other standards to follow

- Use descriptive method and variable names.
- Avoid abbreviations unless universally understood.
- Follow naming convention rules for the programming language.
- Return meaningful HTTP responses and validation errors.
- Be respectful and constructive.

## License

By contributing to this project, you agree that your contributions will be licensed under the same license as the repository.

See the LICENSE file for details.
