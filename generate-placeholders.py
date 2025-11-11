#!/usr/bin/env python3
"""
Generate placeholder images for the drawing tutorials.
These are simple colored rectangles with step numbers.
Replace these with actual drawing images later.
"""

from PIL import Image, ImageDraw, ImageFont
import os

def create_placeholder(folder, step_num, total_steps, color=(200, 200, 255)):
    """Create a placeholder image with step number"""
    img = Image.new('RGB', (600, 600), color='white')
    draw = ImageDraw.Draw(img)
    
    # Draw a colored rectangle
    draw.rectangle([50, 50, 550, 550], fill=color, outline='black', width=3)
    
    # Add text
    try:
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 60)
        small_font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 30)
    except:
        font = ImageFont.load_default()
        small_font = ImageFont.load_default()
    
    # Step number
    text = f"Step {step_num}"
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]
    x = (600 - text_width) / 2
    y = 250
    draw.text((x, y), text, fill='black', font=font)
    
    # Instructions text
    instruction = "Add your drawing image here"
    bbox = draw.textbbox((0, 0), instruction, font=small_font)
    text_width = bbox[2] - bbox[0]
    x = (600 - text_width) / 2
    y = 350
    draw.text((x, y), instruction, fill='gray', font=small_font)
    
    # Save
    os.makedirs(folder, exist_ok=True)
    img.save(f"{folder}/step{step_num}.png")
    print(f"Created {folder}/step{step_num}.png")

# Create placeholder images for all tutorials
tutorials = {
    'cat': 9,
    'flower': 6,
    'smiley': 4,
    'star': 6
}

colors = {
    'cat': (255, 220, 200),
    'flower': (255, 200, 220),
    'smiley': (255, 255, 200),
    'star': (255, 240, 200)
}

for tutorial, num_steps in tutorials.items():
    folder = f"images/{tutorial}"
    color = colors[tutorial]
    for step in range(1, num_steps + 1):
        create_placeholder(folder, step, num_steps, color)

print("\nPlaceholder images created!")
print("Replace these with your actual step-by-step drawing images.")
