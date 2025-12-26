# Vibe Coding Web Game - Shape Match Game Plan

## Game Overview
A rhythm-based shape matching game where players must press the spacebar when animated shapes reach their target outline size. The game features dynamic difficulty progression and audio feedback.

## Core Game Mechanics

### 1. Shape System
- **Available Shapes**: Circle, Square, Triangle, Rectangle, Pentagon, Hexagon, Diamond, Heart, Cloud, Leaf, Flower, Ring, Oval, Trapezoid, Parallelogram, Plus, Chevron, Arrow
- **Shape Colors**:
  - Circle: Blue (#3B82F6)
  - Square: Red (#EF4444)
  - Triangle: Green (#10B981)
  - Rectangle: Orange (#F59E0B)
  - Pentagon: Purple (#8B5CF6)
  - Hexagon: Pink (#EC4899)
  - Heptagon: Indigo (#6366F1)
  - Octagon: Cyan (#06B6D4)
  - Diamond: Magenta (#D946EF)
  - Heart: Rose (#FB7185)
  - Moon: Silver (#C0C0C0)
  - Cloud: Light Blue (#E0F2FE)
  - Leaf: Emerald (#10B981)
  - Flower: Fuchsia (#FF1493)
  - Ring: Amber (#B45309)
  - Oval: Teal (#14B8A6)
  - Trapezoid: Lime (#84CC16)
  - Parallelogram: Violet (#A78BFA)
  - Plus: Coral (#FF6B6B)
  - Chevron: Turquoise (#40E0D0)
  - Arrow: Salmon (#FA8072)
- **Animation**: Shapes continuously grow and shrink between min/max sizes
- **Size Range**: 20px (minimum) to 120px (maximum)
- **Growth Speed**: 2px per frame (50ms intervals)

### 2. Outline System
- **Static Outline**: Displays the target size for each shape
- **Shape Matching**: Outline shape matches current active shape
- **Color Matching**: Outline color matches current shape color
- **Dynamic Sizing**: 
  - **Phase 1 (0-4 points)**: Outline always at maximum size (120px)
  - **Phase 2 (5+ points)**: Variable outline sizes for increased difficulty

### 3. Scoring System
- **Success Condition**: Press spacebar when shape size matches outline (±8px tolerance)
- **Point Award**: +1 point per successful match
- **Miss Penalty**: +1 miss counter
- **Game Over**: 5 misses total
- **Shape Rotation**: New random shape after each attempt

### 4. Audio System
- **Button Press Sound**: 800Hz sine wave (0.1s duration)
- **Success Sound**: 1200Hz sine wave (0.2s duration)
- **Miss Sound**: 300Hz sine wave (0.3s duration)
- **Volume**: 30% gain for all sounds

## Game Progression & Difficulty

### Phase 1: Learning Phase (0-4 points)
- Outline size: Always maximum (120px)
- Predictable timing
- Focus on learning the rhythm

### Phase 2: Challenge Phase (5+ points)
- **Variable Outline Sizes**:
  - Small: 60px (50% of max)
  - Medium: 90px (75% of max)
  - Large: 120px (100% of max)
- **Random Size Selection**: Each new shape gets random outline size
- **Increased Difficulty**: Players must adapt to different target sizes

## Technical Implementation

### State Management
```typescript
interface GameState {
  score: number;           // Current player score
  misses: number;          // Current miss count (max 5)
  gameOver: boolean;       // Game end state
  currentShape: ShapeType; // Active shape type
  shapeSize: number;       // Current animated size
  isGrowing: boolean;      // Animation direction
  outlineSize?: number;    // Target size (Phase 2)
}
```

### Shape Rendering
- **Circle**: CSS border-radius: 50%
- **Square**: Standard div with background color
- **Triangle**: CSS borders or SVG polygon
- **Rectangle**: Standard div with background color (wider aspect ratio)
- **Pentagon**: SVG polygon with 5 points
- **Hexagon**: SVG polygon with 6 points
- **Heptagon**: SVG polygon with 7 points
- **Octagon**: SVG polygon with 8 points
- **Diamond**: SVG polygon or rotated square (45° rotation)
- **Heart**: SVG path using cubic Bezier curves
- **Moon**: SVG path using arcs and circles
- **Cloud**: SVG multiple circles overlapped
- **Leaf**: SVG path with curved edges
- **Flower**: SVG circles arranged radially (5-6 petals)
- **Ring**: SVG circle with border (hollow center)
- **Oval**: CSS ellipse (border-radius with different width/height)
- **Trapezoid**: SVG polygon with 4 points (varied width)
- **Parallelogram**: SVG polygon with skewed edges
- **Plus**: SVG two rectangles (vertical and horizontal)
- **Chevron**: SVG two angled lines forming V shape
- **Arrow**: SVG polygon (triangle with tail)

### Animation Loop
- 50ms interval updates
- Bidirectional size animation (grow/shrink)
- Smooth transitions between min/max bounds

### Input Handling
- Spacebar keydown event listener
- Prevent default browser behavior
- Immediate audio feedback on press

## UI/UX Design

### Layout
- **Header**: Game title, score, miss counter
- **Game Area**: Centered shape and outline display
- **Footer**: Instructions and controls
- **Game Over Screen**: Final score and restart button

### Visual Design
- Dark theme background (#111827)
- White text for contrast
- Shape-specific colors for visual clarity
- Responsive layout for different screen sizes

### Accessibility
- Keyboard-only controls
- High contrast colors
- Clear visual feedback
- Audio cues for game events

## Future Enhancements

### Potential Features
1. **Multiple Difficulty Levels**
   - Beginner: Slower animation, larger tolerance
   - Expert: Faster animation, smaller tolerance

2. **Power-ups**
   - Slow motion: Reduces animation speed temporarily
   - Perfect hit: Larger tolerance window
   - Bonus points: Double score for next successful hit

3. **Shape Variations**
   - Pentagon, Hexagon, Star shapes
   - Rotating shapes
   - Color-changing shapes

4. **Advanced Audio**
   - Background music
   - Combo sound effects
   - Customizable sound themes

5. **Statistics Tracking**
   - Best score persistence
   - Accuracy percentage
   - Play time tracking

6. **Multiplayer Mode**
   - Split-screen competition
   - Online leaderboards
   - Challenge friends

## Development Phases

### Phase 1: Core Implementation ✅
- Basic shape animation
- Spacebar input handling
- Score and miss tracking
- Game over logic
- Audio feedback

### Phase 2: Enhanced Difficulty 🔄
- Variable outline sizes after 5 points
- Dynamic difficulty progression
- Improved visual feedback

### Phase 3: Polish & Features 📋
- Better animations and transitions
- Enhanced audio system
- Mobile responsiveness
- Performance optimizations

### Phase 4: Advanced Features 📋
- Additional shapes
- Power-up system
- Statistics and persistence
- Social features

## Technical Requirements

### Dependencies
- Next.js 14+ (React framework)
- TypeScript (type safety)
- Web Audio API (sound generation)

### Browser Support
- Modern browsers with Web Audio API support
- Keyboard event handling
- CSS3 animations and transforms

### Performance Targets
- 60 FPS animation smoothness
- <100ms input latency
- Minimal memory usage
- Fast initial load time

## Testing Strategy

### Unit Tests
- Game state management
- Score calculation logic
- Shape generation algorithms
- Audio system functionality

### Integration Tests
- Keyboard input handling
- Animation timing accuracy
- Game flow transitions
- Audio-visual synchronization

### User Testing
- Gameplay difficulty balance
- Control responsiveness
- Visual clarity and feedback
- Accessibility compliance

---

*This plan serves as the foundation for the Shape Match Game development and can be updated as new features are implemented or requirements change.*