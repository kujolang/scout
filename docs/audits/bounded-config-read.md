# Bounded configuration read

Scout uses a rooted, bounded read for its selected config.json before parsing. The read accepts regular configuration files up to 1 MiB and preserves the existing precedence and intentional configuration aliases. The boundary fixture accepts valid JSON at the limit and rejects an oversized config before generating a report. The complete Scout suite and version consistency check passed.
